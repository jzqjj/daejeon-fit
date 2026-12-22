// 온통청년 청년정책API에서 대전 청년정책을 가져와 data/ontong-policies.js 와 data/ontong-policies.json 을 만듭니다.
// GitHub Actions가 매일 한 번 실행합니다 (.github/workflows/collect-ontong.yml).
//
// 실행:   ONTONG_KEY_PLCY=인증키 node scripts/collect-ontong.mjs
// 시험:   node scripts/collect-ontong.mjs --from-file 받은결과.json        (인터넷 없이, 받은 JSON으로)
//         node scripts/collect-ontong.mjs --from-file 받은결과.json --all  (대전이 아닌 정책도 포함해 변환만 시험)
//         --out 폴더  를 붙이면 data 대신 그 폴더에 씀 (시험용)
//
// 어떤 정책을 넣을지 (ONTONG_SCOPE):
//   기본값        대전시, 대전 자치구 정책 + 대상 지역에 대전이 들어간 인근 지자체 정책
//   all           위에 더해 중앙부처, 공공기관의 전국 정책까지 (수백 개가 될 수 있음)
//
// 인증키는 코드나 파일에 적지 않습니다. GitHub 저장소 Settings > Secrets and variables > Actions 에
// ONTONG_KEY_PLCY 라는 이름으로 넣으면 실행할 때만 쓰입니다. 오류 문구에도 키가 들어가지 않게 했습니다.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalize, planTaskLookup, daejeonScope, keep } from './ontong-normalize.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const API = 'https://www.youthcenter.go.kr/go/ythip/getPlcy';
// 2026-12-22 시험 결과: 문서와 달리 zipCd 조건을 넣어도 걸러지지 않고 전국 최신순으로 옴 (전체 4,000건).
// 그래서 기본은 zipCd 없이 전부 받아서 여기서 대전 정책만 고름. 나중에 서버 필터가 되는 게 확인되면 ONTONG_ZIP 에 코드를 넣어 켤 수 있음.
const ZIP = process.env.ONTONG_ZIP || '';
const PAGE_SIZE = Number(process.env.ONTONG_PAGE_SIZE || 100);
const MAX_PAGES = Number(process.env.ONTONG_MAX_PAGES || 60);

const SCOPES = (process.env.ONTONG_SCOPE || '').trim() === 'all' ? ['local', 'nearby', 'national'] : ['local', 'nearby'];

const args = process.argv.slice(2);
const fromFile = args.includes('--from-file') ? args[args.indexOf('--from-file') + 1] : null;
const includeAll = args.includes('--all');
const OUT = args.includes('--out') ? resolve(args[args.indexOf('--out') + 1]) : join(ROOT, 'data');
const now = new Date();
const kst = new Date(now.getTime() + 9 * 3600 * 1000).toISOString().slice(0, 10);
const verifiedOn = kst.replace(/-/g, '.');
const today = new Date(kst + 'T00:00:00Z');

async function fetchPage(key, pageNum) {
  const url = new URL(API);
  const q = { apiKeyNm: key, pageNum: String(pageNum), pageSize: String(PAGE_SIZE), rtnType: 'json' };
  if (ZIP) q.zipCd = ZIP;
  url.search = new URLSearchParams(q).toString();
  let last = '';
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      const text = await res.text();
      if (!res.ok) throw new Error('HTTP ' + res.status);
      let data;
      try { data = JSON.parse(text); } catch { data = JSON.parse(text.replace(/[\u0000-\u0019]+/g, ' ')); }
      if (String(data.resultCode) !== '200') throw new Error('resultCode ' + data.resultCode + ' ' + (data.resultMessage || ''));
      return data.result || {};
    } catch (e) {
      last = String(e.message || e).split(key).join('***');
      await new Promise(r => setTimeout(r, 2000 * attempt));
    }
  }
  throw new Error(pageNum + '쪽을 가져오지 못했어요: ' + last);
}

async function main() {
  let raw = [];
  if (fromFile) {
    raw = JSON.parse(readFileSync(fromFile, 'utf8')).result.youthPolicyList;
  } else {
    const key = (process.env.ONTONG_KEY_PLCY || '').trim();
    if (!key) {
      console.error('ONTONG_KEY_PLCY 가 없어요. GitHub 저장소 Settings > Secrets and variables > Actions 에 청년정책API 인증키를 넣어 주세요.');
      process.exit(1);
    }
    let total = Infinity;
    for (let page = 1; page <= MAX_PAGES && (page - 1) * PAGE_SIZE < total; page++) {
      const result = await fetchPage(key, page);
      total = Number(result.pagging?.totCount ?? 0);
      const list = result.youthPolicyList || [];
      raw.push(...list);
      console.log(`${page}쪽: ${list.length}건 (전체 ${total}건)`);
      if (!list.length) break;
      await new Promise(r => setTimeout(r, 300));
    }
    if (raw.length < total) console.warn(`주의: 전체 ${total}건 중 ${raw.length}건만 가져왔어요. MAX_PAGES 또는 PAGE_SIZE를 늘려 주세요.`);
  }

  const treePath = join(ROOT, 'data', 'plan-tree.json');
  const lookup = planTaskLookup(existsSync(treePath) ? JSON.parse(readFileSync(treePath, 'utf8')) : null);
  const seen = new Set(), policies = [], scopeCount = { local: 0, nearby: 0, national: 0 };
  let notDaejeon = 0, national = 0, closed = 0, broken = 0;
  for (const r of raw) {
    const no = String(r?.plcyNo ?? '').trim();
    if (!no || seen.has(no)) continue;
    seen.add(no);
    const scope = daejeonScope(r);
    if (!includeAll && !scope) { notDaejeon++; continue; }
    if (!includeAll && !SCOPES.includes(scope)) { national++; continue; }
    const p = normalize(r, { today, planTasks: lookup, verifiedOn });
    if (!p) { broken++; continue; }
    if (!keep(p, today)) { closed++; continue; }
    if (scope) scopeCount[scope]++;
    policies.push(p);
  }
  policies.sort((a, b) => (a.deadline || '9999').localeCompare(b.deadline || '9999') || a.name.localeCompare(b.name, 'ko'));

  // 실제 수집인데 정책을 하나도 못 받았으면(키 만료, 점검 등) 기존 파일을 지우지 않고 실패로 끝냄.
  // 받기는 했는데 대전 정책만 0건인 날은 정상이라 그대로 저장함.
  if (!fromFile && !raw.length) {
    console.error('온통청년에서 정책을 하나도 받지 못했어요. 인증키 만료나 온통청년 점검을 확인해 주세요. 기존 데이터는 그대로 둡니다.');
    process.exit(2);
  }
  // 수백 건을 받았는데 대전 정책이 0건이면 응답 형식이 바뀌었을 가능성이 커서 기존 데이터를 지키고 실패로 알림
  if (!fromFile && !includeAll && raw.length >= 500 && !policies.length) {
    console.error(`정책 ${raw.length}건을 받았는데 대전 정책이 0건이에요. 응답 형식이나 지역 코드가 바뀌었는지 확인해 주세요. 기존 데이터는 그대로 둡니다.`);
    process.exit(2);
  }

  const payload = { updatedAt: now.toISOString(), updatedOn: verifiedOn, source: '온통청년 청년정책API', scope: SCOPES, fetched: raw.length, count: policies.length, scopeCount, policies };
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, 'ontong-policies.json'), JSON.stringify(payload, null, 1) + '\n');
  writeFileSync(join(OUT, 'ontong-policies.js'),
    '/* 자동으로 만든 파일입니다. 직접 고치지 마세요. scripts/collect-ontong.mjs 가 매일 새로 만듭니다. */\n' +
    'window.DAEJEONFIT_API=' + JSON.stringify(payload) + ';\n');
  console.log(`받은 정책 ${raw.length}건 중 대전과 관계없음 ${notDaejeon}건, 전국 정책(설정으로 제외) ${national}건, 마감 ${closed}건, 형식 오류 ${broken}건을 빼고 ${policies.length}건을 저장했어요.`
    + ` (대전 ${scopeCount.local}, 인근 지역 ${scopeCount.nearby}, 전국 ${scopeCount.national})`);
}

main().catch(e => { console.error(String(e.message || e)); process.exit(1); });
