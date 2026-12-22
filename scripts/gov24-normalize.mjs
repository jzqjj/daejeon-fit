// 정부24(행정안전부 대한민국 공공서비스(혜택) 정보 API) 서비스 1건을 대전핏 앱의 어르신 정책 형식으로 바꿉니다.
// 목록(serviceList), 지원조건(supportConditions), 상세(serviceDetail) 세 응답을 합쳐서 씁니다.
// 글자 정리 규칙(가운뎃점은 쉼표로, HTML 기호는 안전한 글자로)은 온통청년 변환기와 같습니다.
// 인증키는 이 파일과 관계없습니다. 키는 수집 프로그램이 환경변수에서만 읽습니다.

import { tidy, text, blank, cut, lines, methodLine, url } from './ontong-normalize.mjs';

export const GU = ['동구', '중구', '서구', '유성구', '대덕구'];
const DETAIL_BASE = 'https://www.gov.kr/portal/rcvfvrSvc/dtlEx/';

// 어르신 대상인지 보는 낱말. 지원조건의 대상 나이(JA0110, JA0111)가 있으면 그것을 먼저 봄
const SENIOR_TEXT = /노인|어르신|경로당|경로식당|고령|장수|치매|노년|독거노인|홀몸|기초연금|장기요양|(?:6[0-9]|[7-9][0-9]|100)\s*세\s*(?:이상|이후|부터)|만\s*6[05]\s*세/;

// 소관기관이 대전시나 대전 자치구, 대전 공공기관인지
export function isDaejeonOrg(r) {
  const org = tidy(r?.소관기관명).replace(/대전환|대전략/g, '');
  return /대전/.test(org);
}

const age = v => { const x = parseInt(String(v ?? '').trim(), 10); return Number.isFinite(x) && x > 0 && x < 120 ? x : null; };
export function ageRange(cond) { return { min: age(cond?.JA0110), max: age(cond?.JA0111) }; }

export function isSenior(r, cond) {
  const { min, max } = ageRange(cond);
  if (max != null && max < 60) return false;
  if (min != null && min >= 60) return true;
  return SENIOR_TEXT.test(tidy(r?.서비스명) + ' ' + tidy(r?.지원대상));
}

// 앱 분류: 주거, 일자리, 교육, 생활비, 건강, 돌봄, 문화
export function category(r) {
  const f = tidy(r?.서비스분야), t = tidy(r?.서비스명);
  if (/돌봄|보호/.test(f) || /돌봄|요양|치매|안부/.test(t)) return '돌봄';
  if (/보건|의료/.test(f) || /건강|의료|검진|접종|치과|보청기|틀니|임플란트/.test(t)) return '건강';
  if (/고용|창업/.test(f) || /일자리|취업/.test(t)) return '일자리';
  if (/주거/.test(f) || /주택|주거|집수리/.test(t)) return '주거';
  if (/문화|체육|여가|관광/.test(f + ' ' + t)) return '문화';
  if (/교육/.test(f) || /교육|강좌/.test(t)) return '교육';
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
export function normalizeService(r, { cond = null, detail = null, today = new Date(), verifiedOn } = {}) {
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
  let periodText, status = '';
  if (period.start && period.deadline) periodText = dotted(period.start) + '~' + (period.start.slice(0, 4) === period.deadline.slice(0, 4) ? dotted(period.deadline, false) : dotted(period.deadline));
  else if (period.deadline) periodText = '~' + dotted(period.deadline);
  else if (period.always) { periodText = '상시 신청'; status = '상시 신청'; }
  else { periodText = cut(text(pick('신청기한')), 40) || '신청 일정 확인'; status = '일정 확인'; }

  const support = lines(pick('지원내용'));
  const money = /\d[\d,.]*\s*(만|천|억)?\s*원|\d+(\.\d+)?\s*%|무료|전액/;
  const amount = support.find(l => money.test(l)) || support.find(l => l.length >= 8) || text(r.서비스목적요약 || d.서비스목적);

  const target = lines(pick('지원대상'));
  const cond1 = [gu ? `대전 ${gu} 거주` : '대전 거주', ...target].join(', ');

  const docs = [...lines(d.구비서류), ...lines(d.본인확인필요구비서류)].map(x => x.replace(/[,\s]+$/, '')).filter(Boolean);
  const uniqDocs = [...new Set(docs)].slice(0, 8).map(x => cut(x, 90));

  const extra = [];
  if (!blank(pick('신청기한')) && !period.start) extra.push('신청 기한: ' + cut(text(pick('신청기한')), 80));
  const phone = text(r.전화문의 || d.문의처);
  if (phone) extra.push('문의: ' + cut(phone, 80));
  const updated = String(r.수정일시 || d.수정일시 || '').replace(/[^0-9]/g, '');
  if (updated.length >= 8) extra.push(`정부24 최종 수정 ${updated.slice(0, 4)}-${updated.slice(4, 6)}-${updated.slice(6, 8)}`);
  if (!extra.length) extra.push('최신 내용과 세부 자격은 정부24 원문에서 확인하세요.');

  const recv = text(r.접수기관 || d.접수기관명);
  const how = methodLine(pick('신청방법'));
  const dept = text(r.부서명);
  const online = url(d.온라인신청사이트URL);
  const detailUrl = url(r.상세조회URL);

  const p = {
    id: 'gov24-' + id,
    name,
    type: category(r),
    aud: '어르신',
    min, max,
    amount: cut(amount || '공고문에서 지원 내용 확인', 60),
    desc: cut(text(r.서비스목적요약 || d.서비스목적), 90),
    condition: cut(cond1, 300),
    extra: cut(extra.join('. '), 400),
    docs: uniqDocs.length ? uniqDocs : ['공고문에서 제출서류 확인'],
    start: period.start, deadline: period.deadline, period: periodText,
    method: cut([how, recv && !how.includes(recv) ? '(접수: ' + recv + ')' : ''].filter(Boolean).join(' ') || '공고문에서 신청 방법 확인', 90),
    status,
    source: /^https:\/\/(www\.)?gov\.kr\//.test(detailUrl) ? detailUrl : DETAIL_BASE + id,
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
