// 정부24(행정안전부 대한민국 공공서비스(혜택) 정보 API) 서비스 1건을 대전핏 앱의 어르신 정책 형식으로 바꿉니다.
// 목록(serviceList), 지원조건(supportConditions), 상세(serviceDetail) 세 응답을 합쳐서 씁니다.
// 글자 정리 규칙(가운뎃점은 쉼표로, HTML 기호는 안전한 글자로)은 온통청년 변환기와 같습니다.
// 인증키는 이 파일과 관계없습니다. 키는 수집 프로그램이 환경변수에서만 읽습니다.

import { tidy, text, blank, cut, lines, url } from './ontong-normalize.mjs';

export const GU = ['동구', '중구', '서구', '유성구', '대덕구'];
const DETAIL_BASE = 'https://www.gov.kr/portal/rcvfvrSvc/dtlEx/';   // 상세 주소가 없을 때 쓰는 정부24(보조금24) 주소
const GOV_URL = /^https:\/\/([a-z0-9-]+\.)*gov\.kr\//i;              // 정부24 상세 주소 (plus.gov.kr, www.gov.kr)

// 개인이 신청하지 않아도 대상자를 골라 주는 서비스
const AUTO = /신청\s*(절차가?\s*|사항\s*)?없|신청\s*없이|신청\s*불(필요|요)|별도\s*신청\s*불요|미신청|자동(적)?으로\s*(지급|제공|지원|선정)|자동\s*추출|직권/;
// 신청 방법 둘째 줄 앞의 뻔한 이름표 ('주민센터 :', '기타 :' 등)
const PLACE_LABEL = /^(기타|주민센터|시군구|읍면동|행정복지센터|동\s*행정복지센터|신청\s*방법)\s*[:：]\s*/;

// 신청 방법 한 줄 만들기. '방문 신청' 다음 줄에 자세한 곳이 있으면 그 줄을 씀
export function methodText(s) {
  const ls = lines(s).filter(l => !/^[\d\s.~\-()월일화수목금토요:]+$/.test(l) && !/^(신청\s*)?기간\s*[:：]/.test(l));
  if (!ls.length) return { text: '', auto: false };
  const ai = ls.findIndex(l => AUTO.test(l));
  if (ai >= 0) return { text: [ls[ai], ls[ai + 1]].filter(Boolean).join(', '), auto: true };
  const first = ls[0].replace(PLACE_LABEL, ''), second = (ls[1] || '').replace(PLACE_LABEL, '');
  if (first.length <= 12 && /신청|방문|접수|우편/.test(first) && second) {
    return { text: /신청|방문|접수|제출/.test(second) && !second.startsWith('(') ? second : `${first}, ${second}`, auto: false };
  }
  return { text: first, auto: false };
}

// 지원 내용 한 줄 고르기: '혜택' 같은 제목 줄 다음 줄, 금액이 든 줄, 횟수나 시간이 든 줄, 첫 줄 순서
const NOTE = /별개|문의|담당\s*부서|양해|참고|유의/;
const LABEL_ONLY = /^[가-힣\s]{1,6}$/;   // '대상', '혜택', '발급방법' 같은 짧은 제목
export function amountText(support, desc) {
  const li = support.findIndex(l => /^(혜택|지원\s*혜택|급여\s*내용|지원\s*금액|지원\s*액|내용)\s*[:：]?$/.test(l));
  if (li >= 0 && support[li + 1]) return support[li + 1];
  for (const l of support) { const m = l.match(/^(?:혜택|지원\s*(?:금액|액|혜택)|급여\s*내용)\s*[:：]\s*(.+)$/); if (m) return m[1]; }
  const ok = support.filter(l => !NOTE.test(l) && !LABEL_ONLY.test(l));
  const money = /\d[\d,.]*\s*(만|천|억)?\s*원|\d+(\.\d+)?\s*%|무료|전액/;
  return ok.find(l => money.test(l)) || ok.find(l => /\d+\s*(회|시간|식|개|매|벌|병|박)/.test(l) && l !== desc) || ok.find(l => l.length >= 8) || '';
}

// 어르신 대상인지 보는 낱말
// 이름에 이런 말이 있으면 어르신 서비스로 봄 ('장수'는 '보장수급자' 안의 글자와 헷갈리지 않게 따로 확인)
const SENIOR_NAME = /노인|어르신|경로당|경로식당|경로우대|(?<!보)장수(?!급)|치매|독거|홀몸|홀로\s*사는|고령|노년|기초연금|장기요양|효도|실버/;
// 지원 대상 글에 이런 말이 있으면 어르신 서비스로 봄 (괄호 속 다른 사업 이름, '60세 미만' 같은 상한은 빼고 봄)
const SENIOR_TARGET = /노인|어르신|고령자|(?:만\s*)?(?:5[5-9]|[6-9][0-9]|100)\s*세\s*이상/;
// 국가보훈 대상(참전유공자, 독립유공자 등)만 받는 서비스는 어르신 일반 정책과 자격이 달라서 뺌
const VETERAN = /유공자|보훈|참전|애국지사|무공수훈|상이군경/;

// 소관기관이 대전시나 대전 자치구, 대전 공공기관인지
export function isDaejeonOrg(r) {
  const org = tidy(r?.소관기관명).replace(/대전환|대전략/g, '');
  return /대전/.test(org);
}

const age = v => { const x = parseInt(String(v ?? '').trim(), 10); return Number.isFinite(x) && x > 0 && x < 120 ? x : null; };
export function ageRange(cond) { return { min: age(cond?.JA0110), max: age(cond?.JA0111) }; }

export function isSenior(r, cond) {
  const name = tidy(r?.서비스명), target = tidy(r?.지원대상).replace(/\([^)]*\)/g, ' ');
  const { min, max } = ageRange(cond);
  if (max != null && max < 60) return false;                    // 나이 상한이 60세 아래인 서비스
  // 보훈 서비스: 이름에 보훈 낱말이 있거나, 대상이 보훈 대상뿐이면 뺌 (노인세대, 국가유공자 등 여럿을 함께 받는 서비스는 남김)
  if ((VETERAN.test(name) || (VETERAN.test(target) && !SENIOR_TARGET.test(target))) && !/노인|어르신/.test(name)) return false;
  if (SENIOR_NAME.test(name)) return true;
  if (min != null && min >= 55) return true;                     // 지원조건의 대상 나이가 55세 이상
  if (min != null && min < 50) return false;                     // 청년부터 누구나 받는 사업(임대주택 등)은 어르신 정책으로 보지 않음
  return SENIOR_TARGET.test(target);
}

// 앱 분류: 주거, 일자리, 교육, 생활비, 건강, 돌봄, 문화
export function category(r) {
  const f = tidy(r?.서비스분야), t = tidy(r?.서비스명);
  // 이름을 먼저 봄 (돈으로 주는 것, 돌봄, 건강, 일자리, 주거, 교통 순). 이름으로 모르면 정부24 서비스분야로 정함
  if (/축하금|수당|연금|보험료|장려금|위로금|감면|바우처|상품권/.test(t)) return '생활비';
  if (/돌봄|요양|치매|안부|목욕|급식|식사|도시락|생일상|반찬/.test(t)) return '돌봄';
  if (/건강|의료|검진|진단|접종|치과|보청기|틀니|임플란트|병원|재활/.test(t)) return '건강';
  if (/일자리|취업|일하는/.test(t)) return '일자리';
  if (/주택|주거|집수리|임대|안전손잡이/.test(t)) return '주거';
  if (/교통|버스|도시철도|지하철|택시/.test(t)) return '생활비';
  if (/교육|강좌|배움|학습/.test(t)) return '교육';
  if (/문화|체육|여가|관광|나들이/.test(t)) return '문화';
  if (/돌봄|보호/.test(f)) return '돌봄';
  if (/보건|의료/.test(f)) return '건강';
  if (/고용|창업/.test(f)) return '일자리';
  if (/주거/.test(f)) return '주거';
  if (/문화|체육|여가|관광/.test(f)) return '문화';
  if (/교육/.test(f)) return '교육';
  return '생활비';
}

// 신청기한 글자에서 시작일과 마감일 찾기. '~' 앞은 시작, 뒤는 마감. 뒤에 연도가 없으면 앞 연도를 씀
export function parsePeriod(s) {
  const t = tidy(s);
  const DATE = /(\d{4})\s*[.\-/년]\s*(\d{1,2})\s*[.\-/월]\s*(\d{1,2})/;
  const iso = m => `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`;
  const valid = d => d && !Number.isNaN(new Date(d + 'T00:00:00Z').getTime()) && Number(d.slice(5, 7)) <= 12 && Number(d.slice(8, 10)) <= 31;
  const [left, ...rest] = t.split(/~|∼|〜/);
  const right = rest.join('~');
  let start = null, deadline = null;
  const a = left.match(DATE);
  if (rest.length) {
    const b = right.match(DATE);
    if (a) start = iso(a);
    if (b) deadline = iso(b);
    else if (a) { const m = right.match(/^\s*(\d{1,2})\s*[.\-/월]\s*(\d{1,2})/); if (m) deadline = `${a[1]}-${m[1].padStart(2, '0')}-${m[2].padStart(2, '0')}`; }
  } else if (a && /까지|마감/.test(t)) deadline = iso(a);
  if (!valid(start)) start = null;
  if (!valid(deadline)) deadline = null;
  if (start && deadline && deadline < start) start = deadline = null;
  return { start, deadline, always: /상시|연중|수시/.test(t), text: t };
}

const dotted = (k, withYear = true) => { const [y, m, d] = k.split('-'); return withYear ? `${y}.${m}.${d}` : `${m}.${d}`; };

// 서비스 1건 변환. 서비스 ID나 이름이 이상하면 null
// 정부24는 값 여러 개를 '||'로 이어 붙여 줌 (예: '콜센터/042-120||철도정책과/042-270-0922'). 화면에는 쉼표로 보여 줌
const bars = o => (o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'string' ? v.replace(/\s*\|\|\s*/g, ', ') : v])) : o);

export function normalizeService(r, { cond = null, detail = null, today = new Date(), verifiedOn } = {}) {
  r = bars(r); detail = bars(detail);
  const id = String(r?.서비스ID ?? '').trim();
  const name = text(r?.서비스명);
  if (!/^[0-9A-Za-z_-]{4,60}$/.test(id) || !name) return null;
  const d = detail || {};
  const pick = k => (blank(d[k]) ? r?.[k] : d[k]);   // 상세에 있으면 상세를, 없으면 목록 값을 씀

  const org = text(r.소관기관명 || d.소관기관명);
  const gu = (tidy(r.소관기관명).match(/대전광역시\s*(동구|중구|서구|유성구|대덕구)/) || [])[1];
  let { min, max } = ageRange(cond);
  if (min == null) { const m = tidy(r.지원대상).match(/(?:만\s*)?(\d{2,3})\s*세\s*이상/); const n = m ? Number(m[1]) : 0; if (n >= 50 && n <= 100) min = n; }
  if (max != null && max >= 100) max = null;

  const period = parsePeriod(pick('신청기한'));
  const how = methodText(pick('신청방법'));
  const auto = how.auto || AUTO.test(tidy(pick('신청기한')));
  let periodText, status = '';
  if (auto && !period.deadline) { periodText = '신청 없이 대상자에게 지원'; status = '신청 불필요'; }
  else if (period.start && period.deadline) periodText = dotted(period.start) + '~' + (period.start.slice(0, 4) === period.deadline.slice(0, 4) ? dotted(period.deadline, false) : dotted(period.deadline));
  else if (period.deadline) periodText = '~' + dotted(period.deadline);
  else if (period.always) { periodText = '연중 상시 신청'; status = '상시 접수'; }
  else { periodText = cut(text(pick('신청기한')), 40) || '신청 일정 확인'; status = '일정 확인'; }

  const desc = text(r.서비스목적요약 || d.서비스목적);
  const amount = amountText(lines(pick('지원내용')), desc) || desc;

  const target = lines(pick('지원대상'));
  const cond1 = [gu ? `대전 ${gu} 거주` : '대전 거주', ...target].join(', ');

  // 구비서류: '문의 후 방문', '양해 바랍니다' 같은 안내 문장과 담당자가 쓰는 내부 서류는 뺌
  const docs = [...lines(d.구비서류), ...lines(d.본인확인필요구비서류)].map(x => x.replace(/[,\s]+$/, ''))
    .filter(x => x && !/문의\s*후|양해|요청할\s*수|요청할수|필요\s*시|회의록|실태조사/.test(x));
  const uniqDocs = [...new Set(docs)].slice(0, 8).map(x => cut(x, 90));

  const extra = [];
  const periodRaw = text(pick('신청기한'));
  if (periodRaw && !period.start && !auto && !/^(상시|연중|수시)\s*(신청|접수)?$/.test(periodRaw.replace(/\s+/g, ' '))) extra.push('신청 기한: ' + cut(periodRaw, 80));
  const phone = text(r.전화문의 || d.문의처);
  if (phone) extra.push('문의: ' + cut(phone, 80));
  const updated = String(r.수정일시 || d.수정일시 || '').replace(/[^0-9]/g, '');
  if (updated.length >= 8) extra.push(`정부24 최종 수정 ${updated.slice(0, 4)}-${updated.slice(4, 6)}-${updated.slice(6, 8)}`);
  if (!extra.length) extra.push('최신 내용과 세부 자격은 정부24 원문에서 확인하세요.');

  const recv = text(r.접수기관 || d.접수기관명);
  const dept = text(r.부서명);
  const online = url(d.온라인신청사이트URL);
  const detailUrl = url(r.상세조회URL);

  // 신청 방법: 정부24 글이 있으면 그것을, 없으면 온라인 신청 주소, 접수 기관, 소관 부서 순으로 실제 갈 곳을 알려 줌
  const methodMain = how.text ? [how.text, recv && !auto && !how.text.includes(recv) ? '(접수: ' + recv + ')' : ''].filter(Boolean).join(' ')
    : online ? '온라인 신청 (아래 ‘온라인 신청’ 링크)' : recv ? recv + '에 신청' : (org || dept) ? [org, dept].filter(Boolean).join(' ') + '에 문의' : '';

  const p = {
    id: 'gov24-' + id,
    name,
    type: category(r),
    aud: '어르신',
    min, max,
    amount: cut(amount || '공고문에서 지원 내용 확인', 60),
    desc: cut(desc, 90),
    condition: cut(cond1, 300),
    extra: cut(extra.join('. '), 400),
    docs: uniqDocs.length ? uniqDocs : ['공고문에서 제출서류 확인'],
    start: period.start, deadline: period.deadline, period: periodText,
    method: cut(methodMain, 90),
    status,
    source: GOV_URL.test(detailUrl) ? detailUrl : DETAIL_BASE + id,
    sourceLabel: '정부24',
    official: true,
    verifiedOn: verifiedOn || dotted(today.toISOString().slice(0, 10)),
    deadlineTime: '',
    agencyRole: '소관: ' + (org || '정부24 원문 확인') + (dept ? ' ' + dept : '') + (recv ? ', 접수: ' + recv : ''),
    sourceNote: '정부24(행정안전부 공공서비스 정보)에서 자동으로 가져온 정책입니다.',
    api: {
      source: 'gov24', scope: 'local', serviceId: id, org, field: text(r.서비스분야), userType: text(r.사용자구분),
      supportType: text(r.지원유형), registered: String(r.등록일시 || '').slice(0, 19), updated: String(r.수정일시 || '').slice(0, 19)
    }
  };
  if (!blank(pick('선정기준'))) p.selectionRule = cut(text(pick('선정기준')), 120);
  if (gu) p.district = gu;
  if (online && online !== p.source) { p.source2 = online; p.source2Label = '온라인 신청'; }
  return p;
}

// 보여줄지 고르기: 신청 마감일이 지난 지 30일 넘은 서비스는 뺌
export function keepService(p, today = new Date()) {
  if (!p) return false;
  if (p.deadline) {
    const base = new Date(today.toISOString().slice(0, 10) + 'T00:00:00Z');
    if ((new Date(p.deadline + 'T00:00:00Z') - base) / 86400000 < -30) return false;
  }
  return true;
}
