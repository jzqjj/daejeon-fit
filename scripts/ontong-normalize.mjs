// 온통청년 청년정책API(getPlcy) 응답 1건을 대전핏 앱의 정책 형식으로 바꿉니다.
// 앱 정책 형식: id, name, type, aud, min, max, amount, desc, condition, extra, docs,
// start, deadline, period, method, status, source, sourceLabel, official, verifiedOn, deadlineTime,
// selectionRule, exclusionRule, agencyRole (상세 화면의 '정확성, 공정성 기준'과 비교표에 쓰임)
// 인증키는 이 파일과 관계없습니다. 키는 수집 프로그램이 환경변수에서만 읽습니다.

export const DETAIL_URL = 'https://www.youthcenter.go.kr/youthPolicy/ythPlcyTotalSearch/ythPlcyDetail/';

// 대전 법정 시군구 코드 (30000은 대전 전체로 쓰일 때를 대비)
export const DAEJEON = { '30000': '대전 전체', '30110': '동구', '30140': '중구', '30170': '서구', '30200': '유성구', '30230': '대덕구' };
const DAEJEON_GU = ['30110', '30140', '30170', '30200', '30230'];
// 지역 코드가 이만큼 많으면 전국 대상으로 봄 (전국 시군구는 약 250개)
const NATIONWIDE = 200;

// 코드정의서(API코드정보.xlsx)의 뜻. 0049008은 코드정의서에 가운뎃점이 들어간 이름이라 '석박사'로 적음
const CODE = {
  job: { '0013001': '재직자', '0013002': '자영업자', '0013003': '미취업자', '0013004': '프리랜서', '0013005': '일용근로자', '0013006': '(예비)창업자', '0013007': '단기근로자', '0013008': '영농종사자', '0013009': '기타', '0013010': '제한없음' },
  school: { '0049001': '고졸 미만', '0049002': '고교 재학', '0049003': '고졸 예정', '0049004': '고교 졸업', '0049005': '대학 재학', '0049006': '대졸 예정', '0049007': '대학 졸업', '0049008': '석박사', '0049009': '기타', '0049010': '제한없음' },
  major: { '0011001': '인문계열', '0011002': '사회계열', '0011003': '상경계열', '0011004': '이학계열', '0011005': '공학계열', '0011006': '예체능계열', '0011007': '농산업계열', '0011008': '기타', '0011009': '제한없음' },
  mrg: { '0055001': '기혼', '0055002': '미혼', '0055003': '제한없음' },
  sbiz: { '0014001': '중소기업', '0014002': '여성', '0014003': '기초생활수급자', '0014004': '한부모가정', '0014005': '장애인', '0014006': '농업인', '0014007': '군인', '0014008': '지역인재', '0014009': '기타', '0014010': '제한없음' },
  aply: { '0057001': '특정기간', '0057002': '상시', '0057003': '마감' },
  group: { '0054001': '중앙부처', '0054002': '지자체' }
};
const NONE = new Set(['', '-', '없음', '해당없음', '해당 없음', '해당사항 없음', '제한없음', '제한 없음', 'null', 'undefined']);

// 글자 정리: 줄바꿈 통일, 글자 그대로 들어온 \n 처리, 가운뎃점은 쉼표로, 공백 정리
export function tidy(s, { keepLines = false } = {}) {
  let t = String(s ?? '').replace(/\r\n?/g, '\n').replace(/\\n/g, '\n').replace(/\\t/g, ' ');
  t = t.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, ' ');
  // 가운뎃점 모양 글자(·, ㆍ, ･ 등): 줄 맨 앞에 있으면 글머리표라서 지우고, 나머지는 쉼표로 바꿈
  t = t.replace(/(^|\n)[ \t]*[\u00b7\u318d\uff65\u2024\u30fb\u2027\u2219]+[ \t]*/g, '$1');
  t = t.replace(/[ \t]*[\u00b7\u318d\uff65\u2024\u30fb\u2027\u2219][ \t]*/g, ', ');
  t = t.replace(/[ \t\u00a0]+/g, ' ');
  t = keepLines ? t.split('\n').map(l => l.trim()).filter(Boolean).join('\n') : t.replace(/\s*\n\s*/g, ' ');
  return t.trim();
}

// 앱은 정책 글자를 HTML로 바로 화면에 넣습니다. 외부에서 온 글자에 HTML 기호가 섞이면 화면이 깨지거나
// 위험할 수 있어서, 모양이 비슷한 안전한 글자로 바꿉니다: < > → 〈 〉, & → ＆, 따옴표 → 둥근 따옴표
export function safe(s) {
  let dq = 0, sq = 0;
  return String(s ?? '')
    .replace(/&/g, '＆').replace(/</g, '〈').replace(/>/g, '〉')
    .replace(/"/g, () => (dq++ % 2 ? '”' : '“'))
    .replace(/'(?=\d{2}(?!\d))/g, '’')          // '26년 같은 연도 줄임표
    .replace(/'/g, () => (sq++ % 2 ? '’' : '‘'));
}

const text = (s, opt) => safe(tidy(s, opt));
// 비어 있거나 '..' 처럼 기호만 있는 값은 없는 것으로 봄
const blank = s => { const v = tidy(s); return NONE.has(v) || /^[\s.,:;~\-_·()\[\]'"!?]*$/.test(v); };
const codes = s => String(s ?? '').split(',').map(x => x.trim()).filter(Boolean);
const names = (list, table, skip = []) => list.filter(c => !skip.includes(c)).map(c => table[c] || c);
const cut = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);
const BULLET = /^\s*(?:[-*•○●◦▶▷►※☞✔✓□■◆◇▪▫◎★☆>❍▣◈◉❏❑➢➤→⇒,]+|ㅇ(?=\s)|[\u2460-\u2473\u2776-\u277f]|\(?\d{1,2}[).]|[가-하][.)])\s*/;
// 내용 없이 제목만 있는 줄 (예: '신청기간', '■ 제출서류', '공통 제출 서류')
const HEADER_ONLY = /^(공통\s*)?(신청\s*(기간|방법|절차)|제출\s*서류|구비\s*서류|사업\s*(내용|개요|기간|대상)|지원\s*(내용|대상|규모|기준)|선정\s*(기준|방법)|모집\s*(기간|대상|인원)|문의(처)?|참고(사항)?|유의\s*사항|기타)\s*[:：]?$/;
const lines = s => tidy(s, { keepLines: true }).split('\n').filter(l => !/^\s*▣.*▣\s*$/.test(l))
  .map(l => l.replace(BULLET, '').trim()).filter(l => l && !blank(l) && !HEADER_ONLY.test(l)).map(safe);

// 신청 방법: 날짜만 있는 줄은 건너뛰고, 신청 경로가 보이는 줄을 먼저 고름
function methodLine(s) {
  const ls = lines(s).filter(l => !/^[\d\s.~\-()월일화수목금토요:]+$/.test(l));
  return ls.find(l => /신청|접수|방문|온라인|홈페이지|포털|www\.|https?:|앱|우편|이메일|전화/.test(l)) || ls[0] || '';
}

function ymd(s) { const m = String(s ?? '').match(/(\d{4})(\d{2})(\d{2})/); return m ? `${m[1]}-${m[2]}-${m[3]}` : null; }
function dot(k, withYear = true) { const [y, m, d] = k.split('-'); return withYear ? `${y}.${m}.${d}` : `${m}.${d}`; }

// 주소 정리: http, https 주소만 받음. 'www.'로 시작하면 https:// 를 붙임. 공백이나 따옴표가 든 주소는 버림
function url(u) {
  const t = tidy(u);
  if (!t || blank(t) || /[\s"'<>`\\]/.test(t)) return '';
  if (/^https?:\/\/[^/]/i.test(t)) return t;
  if (/^(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(t)) return 'https://' + t;
  return '';
}

// 앱 분류: 주거, 일자리, 교육, 생활비, 건강, 돌봄, 문화
// 중분류 '문화활동 및 생활지원'에는 식비 지원 같은 생활비 정책도 섞여 있어서, 문화는 정책 이름으로만 판단함
export function category(r) {
  const big = tidy(r.lclsfNm), mid = tidy(r.mclsfNm), title = tidy(r.plcyNm);
  if (/돌봄/.test(title + ' ' + mid)) return '돌봄';
  if (big.startsWith('일자리')) return '일자리';
  if (big.startsWith('주거')) return '주거';
  if (big.startsWith('교육')) return '교육';
  if (/건강|마음|심리|정신|의료|검진/.test(title) || /건강/.test(mid)) return '건강';
  if (/문화|예술|여행|관광|체육|스포츠|공연|축제|전시/.test(title)) return '문화';
  if (big.startsWith('금융')) return '생활비';
  if (big.startsWith('참여')) return '문화';
  if (/월세|전세|주택|주거/.test(title)) return '주거';
  if (/취업|일자리|창업|인턴/.test(title)) return '일자리';
  return '생활비';
}

function regionText(zips) {
  const dj = zips.filter(z => DAEJEON[z]);
  const other = zips.length - dj.length;
  if (!zips.length) return '';
  if (zips.length >= NATIONWIDE) return '전국';
  if (!dj.length) return '다른 지역 거주 (대전 아님)';
  if (!other) {
    const gu = dj.filter(z => z !== '30000');
    if (dj.includes('30000') || DAEJEON_GU.every(z => gu.includes(z))) return '대전 거주';
    return '대전 ' + gu.map(z => DAEJEON[z]).join(', ') + ' 거주';
  }
  return '대전 포함 여러 지역';
}

// 대전 청년이 볼 정책인지 판단합니다.
//  'local'    대전시나 대전 자치구 정책 (기관 이름에 대전이 있거나, 대상 지역이 대전뿐인 정책)
//  'nearby'   충청권 다른 지자체 정책인데 대상 지역에 대전이 들어 있는 정책 (충청권 공동사업 등)
//  'national' 중앙부처, 공공기관의 전국 정책 (대상 지역에 대전이 있거나 지역 제한이 없는 정책)
//  ''         대전과 관계없음. 다른 지자체가 전국 청년을 모으는 정책(그 지역으로 이주, 귀환하는 청년 지원 등)도 여기에 들어감
export function daejeonScope(r) {
  const zips = codes(r.zipCd), dj = zips.some(z => DAEJEON[z]);
  const org = [r.sprvsnInstCdNm, r.operInstCdNm, r.rgtrInstCdNm, r.rgtrUpInstCdNm, r.rgtrHghrkInstCdNm].map(tidy).join(' ');
  if (/대전/.test(org.replace(/대전환|대전략/g, ''))) return 'local';
  if (zips.length && zips.every(z => DAEJEON[z])) return 'local';
  if (String(r.pvsnInstGroupCd ?? '').trim() === '0054001') return dj || !zips.length ? 'national' : '';
  // 인근 지역: 대상 지역이 모두 충청권(대전 30, 세종 36, 충북 43, 충남 44)일 때만. 다른 도의 여러 지역 정책은 뺌
  if (dj && zips.every(z => /^(30|36|43|44)/.test(z))) return 'nearby';
  return '';
}
export const isDaejeon = r => Boolean(daejeonScope(r));

// 정책 1건 변환. 정책 번호나 이름이 이상하면 null
export function normalize(r, { today = new Date(), planTasks = null, verifiedOn } = {}) {
  const no = String(r?.plcyNo ?? '').trim();
  const name = text(r?.plcyNm);
  if (!/^[0-9A-Za-z_-]{4,40}$/.test(no) || !name) return null;

  const zips = codes(r.zipCd);
  const aply = String(r.aplyPrdSeCd || '').trim();
  const m = String(r.aplyYmd || '').match(/(\d{8})\s*~\s*(\d{8})/);
  // 끝나는 날이 시작일보다 빠른 잘못된 기간(예: 20260309 ~ 20250316)은 날짜를 쓰지 않고 '신청 일정 확인'으로 둠
  const okRange = m && m[2] >= m[1];
  const start = aply === '0057001' && okRange ? ymd(m[1]) : null;
  const deadline = aply === '0057001' && okRange ? ymd(m[2]) : null;
  const minA = parseInt(r.sprtTrgtMinAge, 10) || 0, maxA = parseInt(r.sprtTrgtMaxAge, 10) || 0;
  const min = minA > 0 && minA < 120 ? minA : null, max = maxA > 0 && maxA < 120 ? maxA : null;
  const job = codes(r.jobCd), school = codes(r.schoolCd), major = codes(r.plcyMajorCd), sbiz = codes(r.sbizCd ?? r.sBizCd);
  const mrg = String(r.mrgSttsCd || '').trim(), earn = String(r.earnCndSeCd || '').trim();
  const scope = daejeonScope(r);

  const cond = [];
  if (min && max) cond.push(`만 ${min}~${max}세`); else if (min) cond.push(`만 ${min}세 이상`); else if (max) cond.push(`만 ${max}세 이하`);
  const region = regionText(zips); if (region) cond.push(region);
  const jobN = names(job, CODE.job, ['0013010']); if (jobN.length) cond.push('취업 상태: ' + jobN.join(', '));
  const schN = names(school, CODE.school, ['0049010']); if (schN.length) cond.push('학력: ' + schN.join(', '));
  const majN = names(major, CODE.major, ['0011009']); if (majN.length) cond.push('전공: ' + majN.join(', '));
  if (mrg === '0055001' || mrg === '0055002') cond.push(CODE.mrg[mrg]);
  if (earn === '0043002') cond.push('소득 기준 있음(공고 확인)');
  if (earn === '0043003' && !blank(r.earnEtcCn)) cond.push('소득: ' + text(r.earnEtcCn));
  const sbN = names(sbiz, CODE.sbiz, ['0014009', '0014010']); if (sbN.length) cond.push('특화 대상: ' + sbN.join(', '));
  if (!blank(r.addAplyQlfcCndCn)) cond.push(text(r.addAplyQlfcCndCn));

  const extra = [];
  if (!blank(r.etcMttrCn)) extra.push(text(r.etcMttrCn));
  const bizS = ymd(r.bizPrdBgngYmd), bizE = ymd(r.bizPrdEndYmd);
  if (bizS && bizE) extra.push(`사업 기간 ${dot(bizS)}~${dot(bizE)}`); else if (!blank(r.bizPrdEtcCn)) extra.push('사업 기간: ' + text(r.bizPrdEtcCn));
  if (r.lastMdfcnDt) extra.push('온통청년 최종 수정 ' + String(r.lastMdfcnDt).slice(0, 10).replace(/[^0-9-]/g, ''));
  if (!extra.length) extra.push('최신 모집 공고와 세부 자격은 온통청년 원문에서 확인하세요.');

  let docs = lines(r.sbmsnDcmntCn).map(d => d.replace(/[,\s]+$/, ''));
  if (docs.length === 1 && docs[0].includes(',') && !docs[0].includes('(')) docs = docs[0].split(',').map(s => s.trim()).filter(Boolean);
  docs = docs.filter(Boolean).slice(0, 8).map(d => cut(d, 90));
  if (!docs.length) docs = ['공고문에서 제출서류 확인'];

  let period, status = '';
  if (aply === '0057002') { period = '상시 신청'; status = '상시 신청'; }
  else if (aply === '0057003') { period = '신청 마감'; status = '신청 마감'; }
  else if (start && deadline) period = dot(start) + '~' + (start.slice(0, 4) === deadline.slice(0, 4) ? dot(deadline, false) : dot(deadline));
  else { period = '신청 일정 확인'; status = '일정 확인'; }

  const apply = url(r.aplyUrlAddr), ref1 = url(r.refUrlAddr1);
  // 지원 내용 줄 고르기: '사업기간', '사업대상' 같은 머리말 줄은 건너뛰고 지원 금액이나 내용이 있는 줄을 먼저 씀
  const allSupport = lines(r.plcySprtCn);
  const header = /^(사업\s*기간|(사업|지원|모집|참여|신청)\s*대상|(지원|신청)\s*자격|대상|기간|(신청|모집)\s*기간|선정\s*(기준|방법)|문의)\s*[:：]/;
  const money = /\d[\d,.]*\s*(만|천|억)?\s*원|\d+(\.\d+)?\s*%|무료|전액/;
  const support = [...allSupport.filter(l => !header.test(l) && money.test(l)),
                   ...allSupport.filter(l => !header.test(l) && /지원|제공|급여|수당|대출|이자|감면|혜택/.test(l))];
  // 금액이나 지원 내용이 보이는 줄이 없으면 정책 설명을 쓰고, 그것도 없을 때만 다른 줄을 씀
  const otherSupport = allSupport.filter(l => !header.test(l) && l.length >= 8);
  const descLines = lines(r.plcyExplnCn);
  const task = planTasks ? safe(planTasks(String(r.bscPlanCycl ?? '').trim(), String(r.bscPlanAsmtNo ?? '').trim())) : '';
  const djZips = zips.filter(z => DAEJEON[z]);
  const gu = djZips.filter(z => z !== '30000');
  const district = gu.length === 1 && zips.every(z => DAEJEON[z]) ? DAEJEON[gu[0]] : undefined;
  const org = text(r.sprvsnInstCdNm), oper = text(r.operInstCdNm);
  // 주관 기관이 '일자리경제과'처럼 부서 이름만 오면 어느 지역인지 모르므로 대상 지역을 괄호로 붙임
  const dept = /^[가-힣A-Za-z0-9()]+(과|팀|국|실|담당관|사업단|센터)$/.test(org);
  const area = region.replace(/ 거주$/, '').replace(/^다른 지역.*$/, '');
  // 신청 방법이 비어 있을 때: 신청 페이지가 있으면 그 링크를, 없으면 운영 기관(없으면 주관 기관)을 알려 줌
  // ('공고문에서 확인하세요' 같은 말 대신 실제로 연락할 곳을 보여 줌)
  const who = (oper || org).replace(/^(재단법인|사단법인|\(재\)|\(사\))\s*/, '');
  const whoFull = who && !oper && dept && area ? area + ' ' + who : who;
  const methodFallback = apply ? '온라인 신청 (아래 ‘신청 페이지’ 링크)' : whoFull ? whoFull + '에 문의' : '';

  const p = {
    id: 'ontong-' + no,
    name,
    type: category(r),
    aud: '청년',
    min, max,
    amount: cut(support[0] || descLines[0] || otherSupport[0] || '공고문에서 지원 내용 확인', 60),
    desc: cut(descLines[0] || support[0] || '', 90),
    condition: cut(cond.join(', ') || '공고문에서 신청 자격 확인', 300),
    extra: cut(extra.join('. '), 400),
    docs,
    start, deadline, period,
    method: cut(methodLine(r.plcyAplyMthdCn) || methodFallback, 90),
    status,
    source: DETAIL_URL + no,
    sourceLabel: '온통청년',
    official: true,
    verifiedOn: verifiedOn || dot(today.toISOString().slice(0, 10)),
    deadlineTime: '',
    agencyRole: org ? '주관: ' + org + (dept && area ? ' (' + area + ')' : '') + (oper && oper !== org ? ', 운영: ' + oper : '') : '신청 기관은 온통청년 원문에서 확인',
    sourceNote: '온통청년 OPEN API에서 자동으로 가져온 정책입니다.' + (task ? ' 국가 청년정책 과제: ' + task + '.' : ''),
    api: {
      plcyNo: no, scope, group: CODE.group[String(r.pvsnInstGroupCd ?? '').trim()] || '',
      // 전국 대상 정책은 지역 코드가 수백 개라서, 대전 코드와 전체 개수만 남김
      zip: djZips, zipCount: zips.length, nationwide: zips.length >= NATIONWIDE,
      job, school, major, mrg, earn, sbiz,
      keywords: codes(r.plcyKywdNm).map(k => text(k)).filter(Boolean),
      lclsf: text(r.lclsfNm), mclsf: text(r.mclsfNm), org, task,
      bizEnd: bizE, registered: String(r.frstRegDt || '').slice(0, 19), updated: String(r.lastMdfcnDt || '').slice(0, 19)
    }
  };
  if (!blank(r.srngMthdCn) && !/^https?:\/\/\S+$/i.test(tidy(r.srngMthdCn))) p.selectionRule = cut(text(r.srngMthdCn), 120);
  if (!blank(r.ptcpPrpTrgtCn)) p.exclusionRule = cut(text(r.ptcpPrpTrgtCn), 120);
  if (district) p.district = district;
  if (apply) { p.source2 = apply; p.source2Label = '신청 페이지'; }
  if (ref1 && ref1 !== apply) { p.source3 = ref1; p.source3Label = '참고 사이트'; }
  return p;
}

// 기본계획 3단계 합본(plan-tree.json)에서 과제 이름 찾기
export function planTaskLookup(tree) {
  const map = new Map();
  for (const plan of tree?.plans || []) for (const w of plan.ways) for (const f of w.focus) for (const t of f.tasks)
    map.set(`${plan.bscPlanCycl}-${t.no}`, `${w.label} › ${f.label} › ${t.label}`);
  return (cycl, no) => map.get(`${cycl}-${no}`) || '';
}

// 보여줄지 고르기: 마감 공고, 신청 마감일이 지난 지 30일 넘은 공고, 사업 기간이 끝난 지 30일 넘은 공고는 뺌
export function keep(p, today = new Date()) {
  if (!p || p.status === '신청 마감') return false;
  const base = new Date(today.toISOString().slice(0, 10) + 'T00:00:00Z');
  const daysFrom = k => (new Date(k + 'T00:00:00Z') - base) / 86400000;
  if (p.deadline && daysFrom(p.deadline) < -30) return false;
  if (p.api?.bizEnd && daysFrom(p.api.bizEnd) < -30) return false;
  return true;
}

// 정부24 어르신 정책 변환기(gov24-normalize.mjs)도 같은 글자 정리 규칙을 씀
export { text, blank, cut, lines, methodLine, ymd, dot, url };
