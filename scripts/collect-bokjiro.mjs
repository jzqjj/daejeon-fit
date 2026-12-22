// 복지로(한국사회보장정보원 지자체복지서비스 API)에서 대전 청년, 어르신 복지서비스를 가져와
// data/bokjiro-policies.js 와 data/bokjiro-policies.json 을 만듭니다. GitHub Actions가 매일 한 번 실행합니다.
//
// 실행:   DATA_GO_KR_KEY=인증키 node scripts/collect-bokjiro.mjs
// 시험:   node scripts/collect-bokjiro.mjs --from-dir 폴더   (폴더 안의 list.json, details.json 으로, 인터넷 없이)
//         --out 폴더  를 붙이면 data 대신 그 폴더에 씀
// 점검:   BOKJIRO_DEBUG=1 이면 대전 서비스 전체의 원자료를 실행 기록에 남기고, 데이터 파일은 쓰지 않음
//
// 인증키는 공공데이터포털 일반 인증키입니다(정부24 수집과 같은 키, GitHub Secrets의 DATA_GO_KR_KEY).
// 코드나 파일에 적지 않고, 오류 문구에도 키가 들어가지 않게 했습니다.
// 개발계정은 목록조회, 상세조회가 각각 하루 1,000번까지라서 상세는 고른 서비스만 받습니다.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseXml, asList } from './xml-lite.mjs';
import { pickService, normalizeService, keepService } from './bokjiro-normalize.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://apis.data.go.kr/B554287/LocalGovernmentWelfareInformations/';
const PER_PAGE = 100, MAX_PAGES = 20;

const args = process.argv.slice(2);
const fromDir = args.includes('--from-dir') ? resolve(args[args.indexOf('--from-dir') + 1]) : null;
const OUT = args.includes('--out') ? resolve(args[args.indexOf('--out') + 1]) : join(ROOT, 'data');
const DEBUG = process.env.BOKJIRO_DEBUG === '1';
const now = new Date();
const kst = new Date(now.getTime() + 9 * 3600 * 1000).toISOString().slice(0, 10);
const verifiedOn = kst.replace(/-/g, '.');
const today = new Date(kst + 'T00:00:00Z');
const sleep = ms => new Promise(r => setTimeout(r, ms));

function keyFromEnv() {
  let k = (process.env.DATA_GO_KR_KEY || '').trim();
  if (/%[0-9A-Fa-f]{2}/.test(k)) { try { k = decodeURIComponent(k); } catch { /* 그대로 씀 */ } }
  return k;
}
function hide(msg, key) {
  let s = String(msg);
  for (const v of [key, encodeURIComponent(key)]) if (v) s = s.split(v).join('***');
  return s;
}

// API 한 번 부르기. 공공데이터포털 오류(인증키 등록 안 됨 등)와 API의 결과 코드 오류를 알기 쉬운 말로 바꿈
async function call(key, op, params) {
  const u = new URL(BASE + op);
  u.search = new URLSearchParams({ ...params, serviceKey: key }).toString();
  let last = '';
  const waits = [5000, 20000, 40000];
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch(u, { headers: { Accept: 'application/xml' } });
      const body = await res.text();
      if (!res.ok) throw new Error(`HTTP ${res.status} ${body.slice(0, 200)}`);
      const doc = parseXml(body);
      const gw = doc.OpenAPI_ServiceResponse?.cmmMsgHeader;
      if (gw) throw new Error(`공공데이터포털 오류 ${gw.returnReasonCode || ''} ${gw.returnAuthMsg || gw.errMsg || ''}`.trim());
      const top = Object.values(doc).find(v => v && typeof v === 'object');
      if (!top) throw new Error('응답 형식이 예상과 달라요: ' + body.slice(0, 200));
      if (top.resultCode && !/^0+$/.test(String(top.resultCode))) throw new Error(`결과 코드 ${top.resultCode} ${top.resultMessage || ''}`.trim());
      return top;
    } catch (e) {
      // 'fetch failed'는 연결 단계 오류라서, 원인(인증서, 주소 찾기, 연결 거부 등)을 함께 남김
      const cause = e?.cause ? ` (원인: ${[e.cause.code, e.cause.message].filter(Boolean).join(' ')})` : '';
      last = hide((e.message || e) + cause, key);
      if (/SERVICE_KEY|등록되지|LIMITED_NUMBER/.test(last)) break;   // 키 문제나 호출 한도는 다시 해도 같음
      if (attempt < 4) await sleep(waits[attempt - 1]);
    }
  }
  const err = new Error(`${op} 호출 실패: ${last}`);
  err.connect = /fetch failed|ECONN|ETIMEDOUT|UND_ERR_CONNECT|ENOTFOUND|EAI_AGAIN/.test(last);
  throw err;
}

async function listDaejeon(key) {
  const out = [];
  let total = Infinity;
  for (let page = 1; page <= MAX_PAGES && out.length < total; page++) {
    const d = await call(key, 'LcgvWelfarelist', { pageNo: String(page), numOfRows: String(PER_PAGE), ctpvNm: '대전광역시' });
    total = Number(d.totalCount ?? 0);
    const rows = asList(d.servList);
    out.push(...rows);
    console.log(`목록 ${page}쪽: ${rows.length}건 (대전 전체 ${total}건)`);
    if (!rows.length) break;
    await sleep(300);
  }
  if (out.length < total) console.warn(`주의: 대전 서비스 ${total}건 중 ${out.length}건만 받았어요.`);
  return out;
}

const count = (rows, f) => Object.entries(rows.reduce((m, r) => { for (const v of f(r)) m[v] = (m[v] || 0) + 1; return m; }, {}))
  .sort((a, b) => b[1] - a[1]).slice(0, 12).map(([v, n]) => `${v} ${n}`).join(', ');
const names = s => String(s ?? '').split(/\s*,\s*/).filter(Boolean);

async function main() {
  const key = keyFromEnv();
  let list, detailRows = [];
  if (fromDir) {
    const read = f => (existsSync(join(fromDir, f)) ? JSON.parse(readFileSync(join(fromDir, f), 'utf8')) : []);
    const rows = v => (Array.isArray(v) ? v : v?.data || []);
    list = rows(read('list.json')); detailRows = rows(read('details.json'));
  } else {
    if (!key) {
      console.log('DATA_GO_KR_KEY 가 없어서 복지로 수집은 건너뛰어요. 기존 데이터는 그대로 둡니다.');
      return;
    }
    list = await listDaejeon(key);
    if (!list.length) {
      console.error('복지로에서 대전 서비스를 하나도 받지 못했어요. 활용신청 승인이나 공공데이터포털 점검을 확인해 주세요. 기존 데이터는 그대로 둡니다.');
      process.exit(2);
    }
  }
  console.log(`생애주기: ${count(list, r => names(r.lifeNmArray).length ? names(r.lifeNmArray) : ['(없음)'])}`);
  console.log(`시군구: ${count(list, r => [r.sggNm || '(대전시)'])}`);

  const details = new Map(detailRows.map(d => [String(d.servId), d]));
  const detailOf = async id => {
    if (details.has(id) || fromDir) return details.get(id);
    try { const d = await call(key, 'LcgvWelfaredetailed', { servId: id }); details.set(id, d); }
    catch (e) { console.warn(`상세를 못 받아 목록 내용만 써요: ${id} (${String(e.message || e).slice(0, 100)})`); }
    await sleep(200);
    return details.get(id);
  };

  // 점검 모드: 대전 서비스 전체 원자료를 한 줄씩 남기고 끝냄 (인증키는 남기지 않음)
  if (DEBUG && !fromDir) {
    for (const r of list) {
      const d = await detailOf(String(r.servId));
      console.log('BOKJIRORAW\t' + JSON.stringify({ row: r, detail: d || null }));
    }
    console.log(`점검 모드라서 데이터 파일은 쓰지 않았어요. 원자료 ${list.length}건을 남겼어요.`);
    return;
  }

  const picked = list.map(r => ({ r, aud: pickService(r) })).filter(x => x.aud);
  console.log(`그중 청년 ${picked.filter(x => x.aud === '청년').length}건, 어르신 ${picked.filter(x => x.aud === '어르신').length}건을 골랐어요.`);
  const policies = [];
  let closed = 0, broken = 0;
  for (const { r, aud } of picked) {
    const d = await detailOf(String(r.servId));
    const p = normalizeService(r, { detail: d, aud, today, verifiedOn });
    if (!p) { broken++; continue; }
    if (!keepService(p, today)) { closed++; continue; }
    policies.push(p);
  }
  policies.sort((a, b) => a.aud.localeCompare(b.aud, 'ko') || a.name.localeCompare(b.name, 'ko'));

  if (!fromDir && list.length >= 50 && !picked.length) {
    console.error(`대전 서비스 ${list.length}건 중 청년, 어르신 서비스가 0건이에요. 응답 형식이 바뀌었는지 확인해 주세요. 기존 데이터는 그대로 둡니다.`);
    process.exit(2);
  }

  const payload = { updatedAt: now.toISOString(), updatedOn: verifiedOn, source: '복지로 지자체 복지서비스', fetched: list.length, count: policies.length, policies };
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, 'bokjiro-policies.json'), JSON.stringify(payload, null, 1) + '\n');
  writeFileSync(join(OUT, 'bokjiro-policies.js'),
    '/* 자동으로 만든 파일입니다. 직접 고치지 마세요. scripts/collect-bokjiro.mjs 가 매일 새로 만듭니다. */\n' +
    'window.DAEJEONFIT_BOKJIRO=' + JSON.stringify(payload) + ';\n');
  console.log(`대전 서비스 ${list.length}건 중 ${picked.length}건을 골라 끝난 서비스 ${closed}건, 형식 오류 ${broken}건을 빼고 ${policies.length}건을 저장했어요.`);
  for (const p of policies.slice(0, 20)) console.log(`  - [${p.aud}] ${p.name} | ${p.type} | ${p.period}${p.district ? ' | ' + p.district : ''}`);
}

main().catch(e => {
  const msg = hide(e.message || e, keyFromEnv());
  // GitHub 서버에서 복지로(apis.data.go.kr)로 연결이 가끔 안 될 때가 있어서, 연결 실패는 경고만 남기고 기존 데이터를 그대로 둠 (다음 날 다시 시도)
  if (e && e.connect) { console.log(`::warning::복지로 서버에 연결하지 못했어요. 기존 데이터는 그대로 두고 다음 수집 때 다시 시도해요. (${msg.slice(0, 160)})`); process.exit(0); }
  console.error(msg); process.exit(1);
});
