// 복지로(한국사회보장정보원 지자체복지서비스 API) 서비스 1건을 대전핏 앱의 정책 형식으로 바꿉니다.
// 목록(LcgvWelfarelist)과 상세(LcgvWelfaredetailed) 응답을 합쳐서 씁니다.
// 글자 정리 규칙(가운뎃점은 쉼표로, HTML 기호는 안전한 글자로)은 온통청년, 정부24 변환기와 같습니다.

import { tidy, text, blank, cut, lines, url } from './ontong-normalize.mjs';
import { amountText, methodText, GU } from './gov24-normalize.mjs';
import { asList } from './xml-lite.mjs';

const names = s => tidy(s).split(/\s*,\s*/).map(x => x.trim()).filter(Boolean);
const VETERAN = /유공자|보훈|참전|애국지사|무공수훈|상이군경/;

// 청년, 어르신 중 누구 서비스인지. 둘 다 아니면 null
// 생애주기가 청년(청소년과 함께인 것까지)뿐이거나 노년(중장년과 함께인 것까지)뿐인 서비스를 고름.
// 아동부터 노년까지 모두 붙은 서비스는 누구나 받는 일반 서비스라서 뺌. 보훈 대상만 받는 서비스도 뺌
export function pickService(r) {
  const life = names(r?.lifeNmArray);
  const name = tidy(r?.servNm);
  if (VETERAN.test(name) || names(r?.trgterIndvdlNmArray).includes('보훈대상자')) return null;
  const youth = life.includes('청년'), senior = life.includes('노년');
  if (youth && !senior && life.every(l => ['청소년', '청년'].includes(l))) return '청년';
  if (senior && !youth && life.every(l => ['중장년', '노년'].includes(l))) return '어르신';
  if (!life.length && /노인|어르신|경로|치매|장수/.test(name)) return '어르신';
  if (!life.length && /청년/.test(name)) return '청년';
  return null;
}

// 앱 분류: 주거, 일자리, 교육, 생활비, 건강, 돌봄, 문화
export function category(r) {
  const t = tidy(r?.servNm), th = names(r?.intrsThemaNmArray).join(' ');
  if (/주택|주거|임대|임차|월세|전세|집수리/.test(t)) return '주거';
  if (/치료|진료|검진|접종/.test(t)) return '건강';
  if (/축하금|수당|연금|보험료|장려금|위로금|감면|바우처|상품권|이자|통장|적금|저축/.test(t)) return '생활비';
  if (/돌봄|요양|치매|안부|목욕|급식|식사|도시락|생일상|반찬/.test(t)) return '돌봄';
  if (/건강|의료|검진|진단|접종|치과|보청기|틀니|임플란트|병원|재활|상담/.test(t)) return '건강';
  if (/일자리|취업|일하는|창업|인턴/.test(t)) return '일자리';
  if (/주택|주거|집수리|임대|월세|전세/.test(t)) return '주거';
  if (/교통|버스|도시철도|지하철|택시/.test(t)) return '생활비';
  if (/교육|강좌|배움|학습|장학/.test(t)) return '교육';
  if (/문화|체육|여가|관광|나들이|복지관|경로당/.test(t)) return '문화';
  if (/보호|돌봄/.test(th)) return '돌봄';
  if (/신체건강|정신건강/.test(th)) return '건강';
  if (/일자리/.test(th)) return '일자리';
  if (/주거/.test(th)) return '주거';
  if (/문화|여가/.test(th)) return '문화';
  if (/교육/.test(th)) return '교육';
  return '생활비';
}

// 한 줄에 '❍ (신청방법) …  ❍ (선정 방법) …'처럼 이어 쓴 글을 글머리표마다 줄로 나누고 '(신청방법)' 같은 이름표를 뗌
const split = s => String(s ?? '').replace(/\s*[❍○●◦■□◆◇▶]\s*/g, '\n').replace(/(^|\n)\s*\((신청\s*방법|선정\s*(기준|방법|절차)|대상자?|서비스\s*(제공|비용)|지원\s*(내용|대상))\)\s*/g, '$1');
const ymd = s => { const m = String(s ?? '').match(/^(\d{4})(\d{2})(\d{2})$/); return m ? `${m[1]}-${m[2]}-${m[3]}` : null; };
const dotted = k => k.replace(/-/g, '.');
const comma = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
// '3,000천원'처럼 천 원 단위로 적힌 금액을 '300만 원'처럼 읽기 쉽게 바꿈
export const won = s => String(s ?? '').replace(/(?<![\d.,])(\d{1,3}(?:,\d{3})+|\d+)\s*천\s*원/g, (m, n) => {
  const v = Number(n.replace(/,/g, '')) * 1000;
  return v % 10000 === 0 ? comma(v / 10000) + '만 원' : comma(v) + '원';
});
// 신청 방법 글 안의 '(https://…)' 주소를 아래 링크 안내로 바꾸고, 주소 바로 뒤에 다음 말이 붙어 있으면 쉼표로 띄움. 닫히지 않은 괄호는 닫음
const PARTICLE = /^(으로|로|에서|에|을|를|의|과|와|은|는|도|만|및)/;
export function linkNote(s, applyLink) {
  let out = String(s ?? '').replace(/\s*\(\s*(https?:\/\/[^\s()<>"']+)\s*\)(\s*)/g, (m, u, sp, off, all) => {
    const rest = all.slice(off + m.length);
    const note = applyLink && url(u) === applyLink ? ' (아래 ‘신청 페이지’ 링크)' : ' (' + u + ')';
    return note + (/^[가-힣]/.test(rest) && !PARTICLE.test(rest) ? ', ' : sp ? ' ' : '');
  }).trim();
  if ((out.match(/\(/g) || []).length > (out.match(/\)/g) || []).length) out += ')';
  return out;
}
const CYCLE = { '월': '매월', '년': '매년', '주': '매주', '분기': '분기마다', '반기': '반기마다', '1회성': '1회', '수시': '수시', '상시': '상시' };

// 서비스 1건 변환. 서비스 ID나 이름이 이상하면 null
export function normalizeService(r, { detail = null, aud = '어르신', today = new Date(), verifiedOn } = {}) {
  const id = String(r?.servId ?? '').trim();
  const name = text(r?.servNm);
  if (!/^[0-9A-Za-z_-]{4,60}$/.test(id) || !name) return null;
  const d = detail || {};
  const pick = k => (blank(d[k]) ? r?.[k] : d[k]);

  const gu = GU.includes(tidy(pick('sggNm'))) ? tidy(pick('sggNm')) : '';
  const desc = text(pick('servDgst'));
  const amount = won(amountText(lines(split(d.alwServCn)), desc) || desc);
  const target = lines(split(d.sprtTrgtCn)).map(won);
  const cond = [gu ? `대전 ${gu} 거주` : '대전 거주', ...target].join(', ');

  // 나이: 지원 대상 글의 'OO세 이상', 'OO세~OO세'
  const all = tidy(d.sprtTrgtCn);
  let min = null, max = null;
  const range = all.match(/(?:만\s*)?(\d{2})\s*세?\s*[~∼〜-]\s*(?:만\s*)?(\d{2})\s*세/) || all.match(/(?:만\s*)?(\d{2})\s*세\s*이상\s*(?:만\s*)?(\d{2})\s*세\s*(?:이하|미만)/);
  if (range) { min = Number(range[1]); max = Number(range[2]); }
  else { const m = all.match(/(?:만\s*)?(\d{2,3})\s*세\s*이상/); if (m) min = Number(m[1]); }
  if (min != null && (min < 10 || min > 100)) min = null;
  if (max != null && (max < 15 || max > 100 || (min != null && max < min))) max = null;

  // 기간: 시행 끝 날짜가 정해져 있으면 그날까지, 아니면 상시
  const start = ymd(d.enfcBgngYmd), endRaw = ymd(d.enfcEndYmd);
  const end = endRaw && endRaw < '9000-01-01' ? endRaw : null;
  const how = methodText(split(d.aplyMtdCn));
  const auto = how.auto;
  // 복지로에는 신청 기간이 따로 없어서: 신청 없이 주는 서비스, 수시 접수 서비스, 그 밖(모집 시기 확인)으로 나눔
  const cycle = tidy(pick('sprtCycNm'));
  let period, status = '';
  if (auto) { period = '신청 없이 대상자에게 지원'; status = '신청 불필요'; }
  else if (end) { period = (start ? dotted(start) : '') + '~' + dotted(end); }
  else if (/수시|상시/.test(cycle)) { period = '연중 수시 신청'; status = '수시 접수'; }
  else { period = '모집 시기는 담당 부서 확인'; status = '일정 확인'; }

  const dept = text(pick('bizChrDeptNm'));
  const contactRows = asList(d.inqplCtadrList).map(c => ({ name: text(c?.wlfareInfoReldNm), tel: text(c?.wlfareInfoReldCn) })).filter(c => c.name || c.tel);
  const contacts = contactRows.map(c => [c.name, c.tel].filter(Boolean).join(' '));
  const homepage = asList(d.inqplHmpgReldList).map(h => url(h?.wlfareInfoReldCn)).find(Boolean) || '';
  const applyUrl = url((tidy(d.aplyMtdCn).match(/https?:\/\/[^\s()<>"']+/) || [])[0]);
  const link = url(r.servDtlLink);
  const source = /^https:\/\/([a-z0-9-]+\.)*bokjiro\.go\.kr\//i.test(link) ? link : 'https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=' + id;
  // 신청 방법이 비어 있으면: 신청 방식 이름(방문, 인터넷 등), 그것도 없으면 첫 문의처(전화번호 포함)나 담당 부서
  const first = contactRows[0];
  const method = (how.text && linkNote(won(how.text), applyUrl && applyUrl !== source ? applyUrl : '')) || (text(pick('aplyMtdNm')) ? text(pick('aplyMtdNm')).replace(/\s*,\s*/g, ', ') + ' 신청' : '')
    || (first ? (first.name || dept) + (first.tel ? '(' + first.tel + ')' : '') + '에 문의' : dept ? dept + '에 문의' : '');

  const extra = [];
  if (contacts.length) extra.push('문의: ' + cut(contacts.slice(0, 2).join(', '), 100));
  const cyc = text(pick('sprtCycNm')), kind = text(pick('srvPvsnNm'));
  const kindText = kind.replace(/\((서비스|바우처)\)/g, '').replace(/\s*\/\s*/g, ', ');
  const cycText = CYCLE[cyc] || cyc;
  if (kindText || cycText) extra.push('지원 형태: ' + (kindText ? kindText + (cycText ? ' (' + cycText + ')' : '') : cycText));
  const updated = ymd(pick('lastModYmd'));
  if (updated) extra.push('복지로 최종 수정 ' + updated);

  const p = {
    id: 'bokjiro-' + id,
    name,
    type: category(r),
    aud,
    min, max,
    amount: cut(amount || desc || '지원 내용은 복지로 원문 참고', 60),
    desc: cut(desc, 90),
    condition: cut(cond, 300),
    extra: cut(extra.join('. '), 400),
    docs: [],
    start: null, deadline: null, period,
    method: cut(method, 90),
    status,
    source,
    sourceLabel: '복지로',
    official: true,
    verifiedOn: verifiedOn || today.toISOString().slice(0, 10).replace(/-/g, '.'),
    deadlineTime: '',
    agencyRole: '담당: ' + (/^대전/.test(dept) ? dept : ['대전광역시', gu, dept].filter(Boolean).join(' ')),
    sourceNote: '복지로(한국사회보장정보원 지자체 복지서비스)에서 자동으로 가져온 정책입니다.',
    api: {
      source: 'bokjiro', scope: 'local', serviceId: id, life: names(pick('lifeNmArray')), theme: names(pick('intrsThemaNmArray')),
      household: names(pick('trgterIndvdlNmArray')), dept, endDate: end
    }
  };
  if (!blank(d.slctCritCn)) p.selectionRule = cut(won(lines(split(d.slctCritCn)).join(', ')), 120);
  if (gu) p.district = gu;
  const links = [[applyUrl, '신청 페이지'], [homepage, '관련 홈페이지']].filter(([u], i, a) => u && u !== p.source && a.findIndex(([v]) => v === u) === i);
  if (links[0]) { p.source2 = links[0][0]; p.source2Label = links[0][1]; }
  if (links[1]) { p.source3 = links[1][0]; p.source3Label = links[1][1]; }
  return p;
}

// 보여줄지 고르기: 시행이 끝난 지 30일 넘은 서비스는 뺌
export function keepService(p, today = new Date()) {
  if (!p) return false;
  const end = p.api?.endDate;
  if (end) {
    const base = new Date(today.toISOString().slice(0, 10) + 'T00:00:00Z');
    if ((new Date(end + 'T00:00:00Z') - base) / 86400000 < -30) return false;
  }
  return true;
}
