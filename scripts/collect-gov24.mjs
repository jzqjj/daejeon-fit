// 정부24(행정안전부 대한민국 공공서비스(혜택) 정보 API)에서 대전 어르신 정책을 가져와
// data/gov24-policies.js 와 data/gov24-policies.json 을 만듭니다. GitHub Actions가 매일 한 번 실행합니다.
//
// 실행:   DATA_GO_KR_KEY=인증키 node scripts/collect-gov24.mjs
// 시험:   node scripts/collect-gov24.mjs --from-dir 폴더   (폴더 안의 list.json, conditions.json, details.json 으로, 인터넷 없이)
//         --out 폴더  를 붙이면 data 대신 그 폴더에 씀
//
// 인증키는 공공데이터포털 '일반 인증키'(Decoding)입니다. 코드나 파일에 적지 않고,
// GitHub 저장소 Settings > Secrets and variables > Actions 의 DATA_GO_KR_KEY 에 넣습니다.
// 키가 없으면 이 수집은 건너뛰고 기존 데이터를 그대로 둡니다. 오류 문구에도 키가 들어가지 않게 했습니다.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizeService, isDaejeonOrg, isSenior, keepService } from './gov24-normalize.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://api.odcloud.kr/api/gov24/v3/';
const PER_PAGE = Number(process.env.GOV24_PER_PAGE || 500);
const MAX_PAGES = Number(process.env.GOV24_MAX_PAGES || 60);

const args = process.argv.slice(2);
const fromDir = args.includes('--from-dir') ? resolve(args[args.indexOf('--from-dir') + 1]) : null;
const OUT = args.includes('--out') ? resolve(args[args.indexOf('--out') + 1]) : join(ROOT, 'data');
const now = new Date();
const kst = new Date(now.getTime() + 9 * 3600 * 1000).toISOString().slice(0, 10);
const verifiedOn = kst.replace(/-/g, '.');
const today = new Date(kst + 'T00:00:00Z');
const sleep = ms => new Promise(r => setTimeout(r, ms));

function keyFromEnv() {
  let k = (process.env.DATA_GO_KR_KEY || '').trim();
  // 'Encoding' 키(%2B 같은 글자가 든 키)를 넣었어도 쓸 수 있게 원래 모양으로 되돌림
  if (/%[0-9A-Fa-f]{2}/.test(k)) { try { k = decodeURIComponent(k); } catch { /* 그대로 씀 */ } }
  return k;
}

function hide(msg, key) {
  let s = String(msg);
  for (const v of [key, encodeURIComponent(key)]) if (v) s = s.split(v).join('***');
  return s;
}

async function call(key, path, params) {
  const u = new URL(BASE + path);
  u.search = new URLSearchParams({ page: '1', perPage: String(PER_PAGE), returnType: 'JSON', ...params, serviceKey: key }).toString();
  let last = '';
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(u, { headers: { Accept: 'application/json' } });
      const body = await res.text();
      if (!res.ok) throw new Error(`HTTP ${res.status} ${body.slice(0, 200)}`);
      const data = JSON.parse(body);
      if (!Array.isArray(data.data)) throw new Error('응답 형식이 예상과 달라요: ' + body.slice(0, 200));
      return data;
    } catch (e) {
      last = hide(e.message || e, key);
      await sleep(2000 * attempt);
    }
  }
  throw new Error(`${path} 호출 실패: ${last}`);
}

async function all(key, path, params = {}) {
  const out = [];
  let total = Infinity;
  for (let page = 1; page <= MAX_PAGES && (page - 1) * PER_PAGE < total; page++) {
    const d = await call(key, path, { ...params, page: String(page) });
    total = Number(d.totalCount ?? d.matchCount ?? 0);
    out.push(...d.data);
    console.log(`${path} ${page}쪽: ${d.data.length}건 (전체 ${total}건)`);
    if (!d.data.length) break;
    await sleep(300);
  }
  if (out.length < total) console.warn(`주의: ${path} 전체 ${total}건 중 ${out.length}건만 받았어요. GOV24_MAX_PAGES를 늘려 주세요.`);
  return out;
}

const count = (rows, k) => Object.entries(rows.reduce((m, r) => (m[r?.[k] ?? '(없음)'] = (m[r?.[k] ?? '(없음)'] || 0) + 1, m), {}))
  .sort((a, b) => b[1] - a[1]).slice(0, 8).map(([v, n]) => `${v} ${n}`).join(', ');

async function main() {
  let list, condRows, detailRows = [];
  const key = keyFromEnv();
  if (fromDir) {
    const read = f => (existsSync(join(fromDir, f)) ? JSON.parse(readFileSync(join(fromDir, f), 'utf8')) : []);
    const rows = v => (Array.isArray(v) ? v : v?.data || []);
    list = rows(read('list.json')); condRows = rows(read('conditions.json')); detailRows = rows(read('details.json'));
  } else {
    if (!key) {
      console.log('DATA_GO_KR_KEY 가 없어서 정부24 어르신 정책 수집은 건너뛰어요. 기존 데이터는 그대로 둡니다.');
      return;
    }
    list = await all(key, 'serviceList');
    if (!list.length) {
      console.error('정부24에서 서비스를 하나도 받지 못했어요. 인증키 승인 상태나 공공데이터포털 점검을 확인해 주세요. 기존 데이터는 그대로 둡니다.');
      process.exit(2);
    }
    console.log(`소관기관유형: ${count(list, '소관기관유형')}`);
  }

  const daejeon = list.filter(isDaejeonOrg);
  console.log(`대전 기관 서비스 ${daejeon.length}건 (${count(daejeon, '소관기관명')})`);

  // 지원조건(대상 나이 등): 전체를 쪽 단위로 받는 게 빠름. 안 되면 대전 서비스만 하나씩 받음
  if (!fromDir) {
    try { condRows = await all(key, 'supportConditions'); }
    catch (e) {
      console.warn('지원조건 전체 받기에 실패해서 대전 서비스만 하나씩 받아요: ' + hide(e.message || e, key));
      condRows = [];
      for (const r of daejeon) {
        try { condRows.push(...(await call(key, 'supportConditions', { 'cond[서비스ID::EQ]': r.서비스ID, perPage: '1' })).data); }
        catch { /* 이 서비스의 지원조건은 없이 진행 */ }
        await sleep(150);
      }
    }
  }
  const conds = new Map(condRows.map(c => [String(c.서비스ID), c]));
  const seniors = daejeon.filter(r => isSenior(r, conds.get(String(r.서비스ID))));
  console.log(`그중 어르신 서비스 ${seniors.length}건`);

  // 상세(구비서류, 온라인 신청 주소 등): 고른 서비스만 하나씩
  const details = new Map(detailRows.map(d => [String(d.서비스ID), d]));
  if (!fromDir) {
    for (const r of seniors) {
      try {
        const d = await call(key, 'serviceDetail', { 'cond[서비스ID::EQ]': r.서비스ID, perPage: '1' });
        if (d.data[0]) details.set(String(r.서비스ID), d.data[0]);
      } catch (e) { console.warn(`상세를 못 받아 목록 내용만 써요: ${r.서비스명} (${hide(e.message || e, key).slice(0, 80)})`); }
      await sleep(150);
    }
  }

  // 점검용: GOV24_DEBUG=1 이면 대전 기관 서비스 전체의 원자료를 실행 기록에 한 줄씩 남김 (고르는 규칙을 다듬을 때만 켬)
  // 인증키는 들어가지 않고, 공개된 서비스 정보만 남김
  if (!fromDir && process.env.GOV24_DEBUG === '1') {
    const strip = o => { const x = { ...(o || {}) }; delete x.전화문의; delete x.문의처; return x; };
    for (const r of daejeon) {
      const id = String(r.서비스ID);
      if (!details.has(id)) {
        try { const d = await call(key, 'serviceDetail', { 'cond[서비스ID::EQ]': id, perPage: '1' }); if (d.data[0]) details.set(id, d.data[0]); }
        catch { /* 상세 없이 남김 */ }
        await sleep(150);
      }
      const c = Object.fromEntries(Object.entries(conds.get(id) || {}).filter(([, v]) => v != null && String(v).trim() !== ''));
      console.log('GOV24RAW\t' + JSON.stringify({ row: strip(r), cond: c, detail: strip(details.get(id)), senior: seniors.includes(r) }));
    }
  }

  const policies = [];
  let closed = 0, broken = 0;
  for (const r of seniors) {
    const p = normalizeService(r, { cond: conds.get(String(r.서비스ID)), detail: details.get(String(r.서비스ID)), today, verifiedOn });
    if (!p) { broken++; continue; }
    if (!keepService(p, today)) { closed++; continue; }
    policies.push(p);
  }
  policies.sort((a, b) => (a.deadline || '9999').localeCompare(b.deadline || '9999') || a.name.localeCompare(b.name, 'ko'));

  // 수천 건을 받았는데 대전 서비스가 0건이면 응답 형식이 바뀌었을 가능성이 커서 기존 데이터를 지킴
  if (!fromDir && list.length >= 1000 && !daejeon.length) {
    console.error(`서비스 ${list.length}건을 받았는데 대전 기관 서비스가 0건이에요. 응답 형식이 바뀌었는지 확인해 주세요. 기존 데이터는 그대로 둡니다.`);
    process.exit(2);
  }

  const payload = { updatedAt: now.toISOString(), updatedOn: verifiedOn, source: '정부24 공공서비스(혜택) 정보', fetched: list.length, daejeon: daejeon.length, count: policies.length, policies };
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, 'gov24-policies.json'), JSON.stringify(payload, null, 1) + '\n');
  writeFileSync(join(OUT, 'gov24-policies.js'),
    '/* 자동으로 만든 파일입니다. 직접 고치지 마세요. scripts/collect-gov24.mjs 가 매일 새로 만듭니다. */\n' +
    'window.DAEJEONFIT_GOV24=' + JSON.stringify(payload) + ';\n');
  console.log(`받은 서비스 ${list.length}건 중 대전 기관 ${daejeon.length}건, 어르신 ${seniors.length}건에서 마감 ${closed}건, 형식 오류 ${broken}건을 빼고 ${policies.length}건을 저장했어요.`);
  for (const p of policies.slice(0, 15)) console.log(`  - ${p.name} | ${p.type} | ${p.period}${p.district ? ' | ' + p.district : ''}`);
}

main().catch(e => { console.error(hide(e.message || e, keyFromEnv())); process.exit(1); });
