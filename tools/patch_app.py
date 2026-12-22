"""원작자의 대전핏 원본 파일에 공공 API 자동 연동(온통청년 청년정책, 정부24 어르신 정책, 복지로 청년, 어르신 복지서비스)을 붙입니다.

사용법: python3 -I tools/patch_app.py 원본폴더 결과폴더 [버전]
 - 원본폴더: 원작자가 보낸 app.js, index.html, pc.html, mobile.html (style.css, desktop.css는 그대로 복사)
 - 결과폴더: 고친 파일을 쓸 곳 (scripts, data, .github 폴더는 건드리지 않음)
 - 버전: HTML의 ?v= 값. 빼면 원본 값의 마지막 글자를 하나 올림(20261222f -> 20261222g)

하는 일
 1. 화면 문구의 가운뎃점(·)을 쉼표로 바꿈. 글머리표로 쓰인 것은 '- '로 바꿈.
    선택지 값과 비교 조건도 같은 규칙으로 함께 바뀌므로 기능은 그대로임.
    예전 방문자의 브라우저에 저장된 답변도 앱이 처음 열릴 때 같은 규칙으로 맞춤(undot).
 2. data/policy-status.js, data/ontong-policies.js, data/gov24-policies.js, data/bokjiro-policies.js 를 app.js 보다 먼저 읽게 HTML에 추가, 버전 번호 올림.
 3. app.js 에 자동 연동 정책을 정책 목록에 더하는 코드, 맞춤 조건 비교, 화면 표시를 붙임.
 4. data/policy-status.js 에 적힌 사업(예산 소진 등)은 검색, 정책 탐색, 맞춤 추천, AI 찾기 목록에서 뺌. 찜 목록과 상세 화면에는 상태와 함께 남김.
 5. 안내된 제출서류가 없는 정책(서류 칸이 '공고문에서 제출서류 확인'뿐인 자동 연동 정책 등)은 상세 화면의 신청 준비 체크리스트를 숨김.
 6. 신청 방법이 비어 있는 자동 연동 정책은 상세 화면의 '신청 방식' 줄을 숨기고, 비교표에는 '안내 없음'으로 보임.
원작자가 코드를 고쳐 다시 보내면 이 스크립트를 다시 돌리면 됨. 붙일 위치를 못 찾으면 멈추고 알려 줌.
"""
import re, sys, shutil
from pathlib import Path

SRC, DST = Path(sys.argv[1]), Path(sys.argv[2])
OLD_VER = re.search(r'app\.js\?v=([0-9A-Za-z]+)', (SRC / 'pc.html').read_text(encoding='utf-8')).group(1)
NEW_VER = sys.argv[3] if len(sys.argv) > 3 else (OLD_VER[:-1] + chr(ord(OLD_VER[-1]) + 1) if OLD_VER[-1].isalpha() and OLD_VER[-1] not in 'zZ' else OLD_VER + 'a')
DOT = '\u00b7'


def undot_source(t):
    t, bullets1 = re.subn(r"(?<=['>])" + DOT + r"[ \t]", '- ', t)       # '· 추출 조건', <span>· 선발 방식
    t, bullets2 = re.subn(r"(?<=\\n)" + DOT + r"[ \t]", '- ', t)        # 문자열 안의 \n· 역할
    t, commas = re.subn(r"[ \t]*" + DOT + r"[ \t]*", ', ', t)
    return t, bullets1 + bullets2, commas


def once(t, old, new, what):
    n = t.count(old)
    if n != 1:
        sys.exit(f'[멈춤] {what}: 붙일 위치를 {n}번 찾았어요 (1번이어야 함). 원본이 바뀌었는지 확인하세요.\n  찾은 글자: {old[:90]}')
    return t.replace(old, new)


API_BLOCK = r"""// ===== 공공 API 자동 연동 (2026.12.22 추가) =====
// data/ontong-policies.js(온통청년 청년정책), data/gov24-policies.js(정부24 어르신 정책), data/bokjiro-policies.js(복지로 청년, 어르신 복지서비스)가
// 넣어 둔 정책을 아래 정책 목록 뒤에 더합니다. 세 파일은 GitHub Actions가 매일 아침 새로 만듭니다 (scripts/collect-*.mjs).
// 파일이 없거나 비어 있으면 기존 정책만 보여요. 이름이 같은 기존 정책이 있으면 기존 정책을 남기되,
// 기존 정책은 마감됐고 자동 연동 쪽에 새 접수 기간이 있으면 새 공고로 보고 함께 보여 줍니다.
// 자동 연동끼리 같은 사업이면 먼저 온 쪽(온통청년, 정부24, 복지로 순)만 보여 줍니다.
const apiSources=(()=>{const out=[];try{for(const [key,label,kind,aud,link,feed] of [['ontong','온통청년','청년정책','청년','https://www.youthcenter.go.kr/',window.DAEJEONFIT_API],['gov24','정부24','어르신 정책','어르신','https://www.gov.kr/',window.DAEJEONFIT_GOV24],['bokjiro','복지로','청년, 어르신 복지서비스','','',window.DAEJEONFIT_BOKJIRO]])if(feed&&typeof feed==='object'&&Array.isArray(feed.policies))out.push({key,label,kind,aud,link,feed})}catch(e){}return out})();
// 화면 문구의 가운뎃점을 쉼표로 바꾸면서, 예전에 이 브라우저에 저장된 답변도 같은 모양으로 맞춥니다.
const undot=v=>typeof v==='string'?v.replace(/[ \t]*\u00b7[ \t]*/g,', '):Array.isArray(v)?v.map(undot):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[undot(k),undot(x)])):v;
// 외부에서 온 글자는 화면에 HTML로 들어가므로 HTML 기호를 모양이 비슷한 안전한 글자로 바꿉니다.
const ontongText=v=>String(v??'').replace(/&/g,'＆').replace(/</g,'〈').replace(/>/g,'〉').replace(/"/g,'”').replace(/'/g,'’').replace(/[ \t]*[\u00b7\u318d][ \t]*/g,', ').trim();
const ontongUrl=v=>{const u=String(v??'').trim();return /^https?:\/\/[^\s"'<>`\\]+$/i.test(u)?u:''};
// 비교용 이름: 괄호, 연도, 기호를 지우고, 앞의 지역 이름(대전, 구 이름)과 '노인, 어르신, 무료', 끝의 '지원, 사업, 지급, 서비스' 같은 말을 뗌
// (예: '대전시 장수축하금'과 '장수축하금 지급', '노인 경로식당 급식 지원'과 '경로식당 무료급식지원'이 같은 이름이 됨)
const ontongKey=s=>String(s??'').replace(/\([^)]*\)|20\d\d년?|[^가-힣A-Za-z0-9]/g,'').replace(/^(대전광역시|대전시|대전)/,'').replace(/^(동구|중구|서구|유성구|대덕구)/,'').replace(/노인|어르신|무료/g,'').replace(/(지원사업|사업|지원|운영|프로그램|지급|서비스|안내)+$/,'');
// 이름이 조금 달라도 같은 사업인지: 두 이름을 두 글자씩 끊은 조각이 서로 70% 이상 겹치면 같은 사업으로 봄
// ('가족돌봄청년'처럼 대상만 같은 다른 사업은 겹치는 비율이 낮아서 따로 보여요)
const ontongSame=(a,b)=>{if(a.length<4||b.length<4)return false;if(a===b)return true;const g=s=>new Set([...s].slice(1).map((c,i)=>s[i]+c)),x=g(a),y=g(b);let n=0;for(const v of x)if(y.has(v))n++;return 2*n/(x.size+y.size)>=0.7};
const ontongCodes=(v,re)=>Array.isArray(v)?v.map(String).filter(c=>re.test(c)):[];
const ontongGu={'30110':'동구','30140':'중구','30170':'서구','30200':'유성구','30230':'대덕구'};
function ontongPolicies(sources,seed){
 const ids=new Set(seed.map(p=>p.id)),out=[],seen=[];
 // 구 이름이 서로 다른 사업(예: 동구 사업과 서구 사업)은 이름이 비슷해도 다른 사업으로 봄
 const guOf=(n,d)=>['동구','중구','서구','유성구','대덕구'].includes(d)?d:((String(n??'').match(/(동구|중구|서구|유성구|대덕구)/)||[])[1]||'');
 const seedInfo=seed.map(p=>({k:ontongKey(p.name),aud:p.aud,gu:guOf(p.name,p.district),closed:Boolean((p.deadline&&remaining(p.deadline)<0)||/종료|마감/.test(p.status||''))})).filter(s=>s.k.length>=4);
 const day=v=>/^\d{4}-\d{2}-\d{2}$/.test(v??'')?v:null,age=v=>Number.isInteger(v)&&v>0&&v<120?v:null;
 for(const s of sources)for(const r of s.feed.policies){
  if(!r||typeof r!=='object'||!new RegExp('^'+s.key+'-[0-9A-Za-z_-]{4,60}$').test(String(r.id))||ids.has(r.id))continue;
  const name=ontongText(r.name),type=categories.includes(r.type)&&r.type!=='전체'?r.type:'',a=r.api&&typeof r.api==='object'?r.api:{};
  const aud=s.aud||(['청년','어르신'].includes(r.aud)?r.aud:'');   // 복지로처럼 청년, 어르신이 섞인 자료는 정책마다 대상이 있음
  if(!name||!type||!aud)continue;
  const key=ontongKey(name),scope=['local','nearby','national'].includes(a.scope)?a.scope:'';
  const gu=guOf(name,r.district);
  const same=x=>x.aud===aud&&!(x.gu&&gu&&x.gu!==gu)&&(scope==='national'?x.k===key:ontongSame(key,x.k));
  const dup=seedInfo.find(same);
  // 새 공고로 보려면: 온통청년은 마감 전이면 되고, 접수 기간 정보가 없는 정부24, 복지로는 실제 마감일이 있어야 함
  const open=!(day(r.deadline)&&remaining(day(r.deadline))<0)&&!/마감/.test(r.status||'')&&(s.key==='ontong'||Boolean(day(r.deadline)));
  if(dup&&!(dup.closed&&open))continue;
  if(seen.some(same))continue;
  ids.add(r.id);seen.push({k:key,aud,gu});
  const p={id:r.id,name,type,aud,min:age(r.min),max:age(r.max),amount:ontongText(r.amount)||'공고문에서 지원 내용 확인',desc:ontongText(r.desc),condition:ontongText(r.condition)||'공고문에서 신청 자격 확인',extra:ontongText(r.extra),docs:(Array.isArray(r.docs)?r.docs:[]).map(ontongText).filter(Boolean).slice(0,8),start:day(r.start),deadline:day(r.deadline),period:ontongText(r.period)||'신청 일정 확인',method:ontongText(r.method).replace(/^공고문에서 신청 방법 확인$/,''),status:ontongText(r.status),source:ontongUrl(r.source)||s.link,sourceLabel:s.label,official:true,verifiedOn:ontongText(r.verifiedOn||s.feed.updatedOn),deadlineTime:'',sourceNote:ontongText(r.sourceNote),
   api:{source:s.key,scope,nationwide:a.nationwide===true,zip:ontongCodes(a.zip,/^\d{5}$/),job:ontongCodes(a.job,/^\d{7}$/),school:ontongCodes(a.school,/^\d{7}$/),major:ontongCodes(a.major,/^\d{7}$/),sbiz:ontongCodes(a.sbiz,/^\d{7}$/),mrg:/^\d{7}$/.test(a.mrg??'')?a.mrg:'',earn:/^\d{7}$/.test(a.earn??'')?a.earn:''}};
  if(!p.docs.length)p.docs=['공고문에서 제출서류 확인'];
  if(p.start&&p.deadline&&p.deadline<p.start){p.start=p.deadline=null;p.status=p.status||'일정 확인'}
  for(const k of ['selectionRule','exclusionRule','agencyRole']){const t=ontongText(r[k]);if(t)p[k]=t}
  const s2=ontongUrl(r.source2),s3=ontongUrl(r.source3);
  if(s2){p.source2=s2;p.source2Label=ontongText(r.source2Label)||'신청 페이지'}
  if(s3){p.source3=s3;p.source3Label=ontongText(r.source3Label)||'참고 사이트'}
  if(s.key!=='ontong'&&['동구','중구','서구','유성구','대덕구'].includes(r.district))p.district=r.district;
  out.push(p);
 }
 return out;
}
// 온통청년 정책의 자격 코드를 '내 조건'과 비교합니다. 확인할 수 없는 조건은 탈락시키지 않고 '확인 필요'로 둡니다.
// 정부24 어르신 정책은 원본의 어르신 비교 규칙(나이, 대전 거주, 거주 구)을 그대로 씁니다.
const ontongJob={'대학생':['0013003'],'구직 중':['0013003'],'현재 근로하지 않음':['0013003'],'직장인':['0013001'],'아르바이트, 단기근로':['0013005','0013007'],'자영업':['0013002','0013006']};
const ontongNames={job:{'0013001':'재직자','0013002':'자영업자','0013003':'미취업자','0013004':'프리랜서','0013005':'일용근로자','0013006':'(예비)창업자','0013007':'단기근로자','0013008':'영농종사자'},school:{'0049001':'고졸 미만','0049002':'고교 재학','0049003':'고졸 예정','0049004':'고교 졸업','0049005':'대학 재학','0049006':'대졸 예정','0049007':'대학 졸업','0049008':'석박사'},major:{'0011001':'인문계열','0011002':'사회계열','0011003':'상경계열','0011004':'이학계열','0011005':'공학계열','0011006':'예체능계열','0011007':'농산업계열'},sbiz:{'0014001':'중소기업','0014002':'여성','0014003':'기초생활수급자','0014004':'한부모가정','0014005':'장애인','0014006':'농업인','0014007':'군인','0014008':'지역인재'}};
function ontongMatch(p,x,condition,known,unknown,conflict,value,benefits){
 const a=p.api;if(a.source!=='ontong')return;
 const pick=(k,none)=>a[k].filter(c=>c!==none),label=(k,cs)=>cs.map(c=>ontongNames[k][c]||'기타').join('/');
 const gu=[...new Set(a.zip.map(z=>ontongGu[z]).filter(Boolean))];
 if(a.zip.length&&!a.nationwide){condition(x.residence,v=>v==='네','대전 거주');if(!a.zip.includes('30000')&&gu.length&&gu.length<5)condition(x.district,v=>gu.includes(v),gu.join('/')+' 거주')}
 else if(!a.zip.length&&a.scope==='local')unknown.push('거주 지역 조건');
 const job=pick('job','0013010');
 if(job.length){const mine=ontongJob[x.job];if(!value(x.job)||!mine||job.includes('0013009'))unknown.push('취업 상태('+label('job',job)+')');else if(mine.some(c=>job.includes(c)))known.push('취업 상태');else conflict.push('취업 상태');}
 const school=pick('school','0049010');
 if(school.length){if((x.student==='재학'||x.job==='대학생')&&school.some(c=>c==='0049005'||c==='0049006'))known.push('대학 재학');else unknown.push('학력('+label('school',school)+')');}
 const major=pick('major','0011009');if(major.length)unknown.push('전공('+label('major',major)+')');
 if(a.mrg==='0055001'||a.mrg==='0055002')unknown.push(a.mrg==='0055001'?'기혼 여부':'미혼 여부');
 if(a.earn==='0043002'||a.earn==='0043003')unknown.push('소득 기준');
 const sbiz=pick('sbiz','0014010').filter(c=>c!=='0014009');
 if(sbiz.length){if(sbiz.includes('0014003')&&benefits.includes('기초생활수급'))known.push('기초생활수급');else unknown.push('특화 대상('+label('sbiz',sbiz)+')');}
}
// 받침에 따라 '이/가'
const iga=w=>{const c=String(w).charCodeAt(String(w).length-1)-0xAC00;return c>=0&&c<11172&&c%28?'이':'가'};
function ontongGuide(){
 let html='';
 // 링크가 없는 출처(복지로)는 원본에 이미 있는 같은 이름의 링크 바로 아래에 오도록 먼저 씀
 for(const s of [...apiSources].sort((a,b)=>Boolean(a.link)-Boolean(b.link))){
  const n=policies.filter(p=>p.api&&p.api.source===s.key).length,f=s.feed;
  html+=(s.link?'<br><a class="source-link" href="'+s.link+'" target="_blank" rel="noopener">'+s.label+'</a>':'')+'<p class="small-empty">'+(n?'이 중 '+s.kind+' '+n+'개는 '+s.label+'에서 매일 자동으로 가져와요.':f.updatedAt?s.label+' 자료를 매일 확인해요. 지금은 새로 보여 줄 대전 '+s.kind+iga(s.kind)+' 없어요.':s.label+' 자동 연동을 준비했어요. 첫 자동 수집부터 대전 '+s.kind+iga(s.kind)+' 채워져요.')+(f.updatedOn?' (마지막 확인 '+esc(f.updatedOn)+')':'')+'</p>'+(n?'<button class="textbtn" data-ontong="'+s.key+'">'+s.label+' 연동 정책 보기</button>':'');
 }
 return html;
}
// 예산 소진, 조기 마감 표시: data/policy-status.js(운영자가 직접 적는 파일)에 적힌 사업은 상태를 바꾸고 soldOut 표시를 붙입니다.
// 마감된 사업(예산 소진, 신청 기간이 끝났거나 상태가 종료, 마감인 사업)은 검색, 정책 탐색, 맞춤 추천, AI 찾기 목록에서 빠지고,
// 찜 목록, 캘린더, 상세 화면에는 상태와 함께 남습니다. 마감 판단은 원본의 isClosed 규칙(마감일 지남, 상태에 종료나 마감)에 예산 소진을 더한 것입니다.
// until 날짜가 지나면 표시를 풉니다(새해 예산으로 다시 열리는 사업용).
function applyPolicyStatus(list){
 const feed=window.DAEJEONFIT_STATUS,items=feed&&Array.isArray(feed.closed)?feed.closed:[],now=dateKey(today);
 for(const s of items){
  if(!s||typeof s!=='object')continue;
  const until=/^\d{4}-\d{2}-\d{2}$/.test(String(s.until||''))?String(s.until):'';
  if(until&&now>until)continue;
  const id=String(s.id||'').trim(),key=ontongKey(s.name);
  const p=list.find(x=>id?x.id===id:key.length>=4&&ontongKey(x.name)===key);
  if(!p)continue;
  p.status=ontongText(s.status)||'예산 소진';p.soldOut=true;
  const note=ontongText(s.note);if(note)p.sourceNote=note+(p.sourceNote?' '+p.sourceNote:'');
 }
 return list;
}
// 정책 탐색 개수 문구 뒤에 붙는 말: 자동 연동 개수, 신청 마감과 예산 소진으로 목록에서 뺀 개수
function exploreNote(ps){
 const notes=[],auto=ps.filter(p=>p.api).length,hidden=selectedPolicies(true).filter(isClosed),sold=hidden.filter(p=>p.soldOut),ended=hidden.filter(p=>!p.soldOut),out=[];
 if(auto)notes.push('자동 연동 '+auto+'개 포함');
 if(ended.length)out.push('신청 마감 '+ended.length+'개');
 if(sold.length){const s=[...new Set(sold.map(p=>p.status))];out.push((s.length===1?s[0]:'접수 마감')+' '+sold.length+'개')}
 if(out.length)notes.push(out.join(', ')+' 제외');
 return notes.length?' ('+notes.join(', ')+')':'';
}
// 실제 제출서류만 고르기: 서류 칸이 '공고문에서 제출서류 확인', '해당 없음' 같은 안내뿐이면 서류가 없는 것으로 봅니다.
// 서류가 없으면 상세 화면의 신청 준비 체크리스트를 숨기고, 비교표와 방문 동선의 서류 목록에서도 뺍니다.
const NO_DOC=/^(공고문?(에서|을|를)?\s*(제출\s*)?서류\s*확인|공고문?\s*(확인|참고|참조)|해당\s*(사항\s*)?없음|없음|별도\s*(제출\s*)?서류\s*없음|제출\s*서류\s*없음|추후\s*공고)$/;
const realDocs=p=>(Array.isArray(p.docs)?p.docs:[]).filter(d=>!NO_DOC.test(String(d).trim()));
// ===== 공공 API 자동 연동 끝 =====
"""

API_CLICK = r"""document.addEventListener('click',e=>{const b=e.target.closest('[data-ontong]');if(!b)return;const s=apiSources.find(x=>x.key===b.dataset.ontong);if(!s)return;stopVoice();page='explore';cat='전체';st.audience=s.aud||'전체';query=s.label;selectedDate='';persist();render();window.scrollTo({top:0,behavior:'instant'})});
"""


def patch_app(t):
    t, bullets, commas = undot_source(t)
    if DOT in t:
        sys.exit('[멈춤] 가운뎃점이 남았어요')
    t = once(t, "const policies=policySeed.map(p=>({...p,verifiedOn:p.verifiedOn||'2026.12.22'})), find=id=>policies.find(p=>p.id===id);",
             API_BLOCK + "const policies=applyPolicyStatus([...policySeed.map(p=>({...p,verifiedOn:p.verifiedOn||'2026.12.22'})),...ontongPolicies(apiSources,policySeed)]), find=id=>policies.find(p=>p.id===id);",
             '정책 목록 만들기')
    t = once(t, "JSON.parse(localStorage.getItem('daejeonfitV1')||'{}')", "undot(JSON.parse(localStorage.getItem('daejeonfitV1')||'{}'))", '저장된 답변 불러오기')
    t = once(t, " if(p.aud==='청년'){\n", " if(p.aud==='청년'){\n  if(p.api)ontongMatch(p,x,condition,known,unknown,conflict,value,benefits);\n", '맞춤 조건 비교')
    t = once(t, "(p.name+' '+p.desc+' '+p.type+' '+p.condition+' '+p.aud+' '+p.extra)", "(p.name+' '+p.desc+' '+p.type+' '+p.condition+' '+p.aud+' '+p.extra+(p.api?' '+p.sourceLabel:''))", '검색 대상')
    label_old = "p.type+', '+p.aud+', '+'공식 안내'"
    if t.count(label_old) != 2:
        sys.exit(f'[멈춤] 카드와 상세 화면의 표시 문구를 {t.count(label_old)}번 찾았어요 (2번이어야 함)')
    t = t.replace(label_old, "p.type+', '+p.aud+', '+(p.api?p.sourceLabel+' 연동':'공식 안내')")
    t = once(t, "('공식 정책 안내, '+esc(p.verifiedOn)+' 확인. 최종 자격 및 최신 모집은 원문 확인. '+esc(p.sourceNote||''))",
             "((p.api?p.sourceLabel+' 자동 연동, '+esc(p.verifiedOn)+' 갱신. ':'공식 정책 안내, '+esc(p.verifiedOn)+' 확인. ')+'최종 자격 및 최신 모집은 원문 확인. '+esc(p.sourceNote||''))",
             '상세 화면 안내 문구')
    t = once(t, "<p class=\"sub\">정책 '+ps.length+'개, 공식 정책 안내</p>",
             "<p class=\"sub\">정책 '+ps.length+'개, 공식 정책 안내'+exploreNote(ps)+'</p>",
             '정책 탐색 개수 문구')
    t = once(t, "rel=\"noopener\">복지로</a></div>'}", "rel=\"noopener\">복지로</a>'+ontongGuide()+'</div>'}", '공식 정책 정보 칸')
    t = once(t, "\nrender();\nif(!st.profile.completed)startSetup();", "\n" + API_CLICK + "render();\nif(!st.profile.completed)startSetup();", '연동 정책 보기 버튼')
    # 마감된 사업(예산 소진 포함): 검색, 탐색, 추천, AI 찾기 목록에서 뺌. 개수 표시도 목록과 맞춤
    t = once(t, "const isClosed=p=>Boolean((p.deadline&&remaining(p.deadline)<0)||/종료|마감/.test(p.status||''));",
             "const isClosed=p=>Boolean(p.soldOut||(p.deadline&&remaining(p.deadline)<0)||/종료|마감/.test(p.status||''));", '마감 판단')
    t = once(t, "function selectedPolicies(){let q=query.trim().toLowerCase(),terms=q.split(/\\s+/).filter(Boolean);return policies.filter(p=>(cat==='전체'||p.type===cat)",
             "function selectedPolicies(withClosed=false){let q=query.trim().toLowerCase(),terms=q.split(/\\s+/).filter(Boolean);return policies.filter(p=>(withClosed||!isClosed(p))&&(cat==='전체'||p.type===cat)", '검색, 탐색 목록')
    t = once(t, " const ranked=policies.filter(p=>p.aud===extracted.group)", " const ranked=policies.filter(p=>p.aud===extracted.group&&!isClosed(p))", 'AI 찾기 목록')
    t = once(t, "<label>탐색 가능한 정책</label><strong>'+policies.length+'개</strong>", "<label>탐색 가능한 정책</label><strong>'+policies.filter(p=>!isClosed(p)).length+'개</strong>", '홈 정책 수')
    t = once(t, "청년, 어르신 정책 '+policies.length+'개를", "청년, 어르신 정책 '+policies.filter(p=>!isClosed(p)).length+'개를", '공식 정책 정보 정책 수')
    # 안내된 제출서류가 없으면 체크리스트를 숨기고, 비교표와 방문 동선 서류 목록에서도 안내 문구를 뺌
    t = once(t, "<h3>신청 준비 체크리스트</h3>", "'+(realDocs(p).length?'<h3>신청 준비 체크리스트</h3>", '체크리스트 시작')
    t = once(t, "준비 완료 '+checks.length+' / '+p.docs.length+'</p><h3>공식 정보 확인</h3>", "준비 완료 '+checks.length+' / '+p.docs.length+'</p>':'')+'<h3>공식 정보 확인</h3>", '체크리스트 끝')
    t = once(t, "['필요 서류',p=>p.docs.join(', ')]", "['필요 서류',p=>realDocs(p).join(', ')||'안내된 제출서류 없음']", '비교표 필요 서류')
    t = once(t, "chosen.flatMap(p=>p.docs||[])", "chosen.flatMap(p=>realDocs(p))", '방문 동선 통합 서류')
    # 신청 방법이 비어 있으면 상세 화면의 '신청 방식' 줄을 숨기고, 비교표에는 '안내 없음'
    t = once(t, "<label>신청 방식</label><span>'+p.method+'</span>", "'+(p.method?'<label>신청 방식</label><span>'+p.method+'</span>':'')+'", '상세 화면 신청 방식')
    t = once(t, "['신청 방식',p=>p.method]", "['신청 방식',p=>p.method||'안내 없음']", '비교표 신청 방식')
    return t, bullets, commas


def patch_html(t, name):
    t, bullets, commas = undot_source(t)
    if bullets or DOT in t:
        sys.exit(f'[멈춤] {name}: 예상과 다른 가운뎃점')
    if t.count(OLD_VER) < 2:
        sys.exit(f'[멈춤] {name}: 버전 번호 {OLD_VER} 를 찾지 못했어요')
    t = t.replace(OLD_VER, NEW_VER)
    t = once(t, f'<script src="app.js?v={NEW_VER}"></script>',
             f'<script src="data/policy-status.js"></script><script src="data/ontong-policies.js"></script><script src="data/gov24-policies.js"></script><script src="data/bokjiro-policies.js"></script><script src="app.js?v={NEW_VER}"></script>',
             name + ' 데이터 파일 읽기')
    return t, commas


DST.mkdir(parents=True, exist_ok=True)
app, bullets, commas = patch_app((SRC / 'app.js').read_text(encoding='utf-8'))
(DST / 'app.js').write_text(app, encoding='utf-8')
print(f'app.js: 가운뎃점 {commas}곳은 쉼표로, 글머리표 {bullets}곳은 "- "로 바꾸고 연동 코드를 붙였어요')
for name in ['index.html', 'pc.html', 'mobile.html']:
    html, c = patch_html((SRC / name).read_text(encoding='utf-8'), name)
    (DST / name).write_text(html, encoding='utf-8')
    print(f'{name}: 가운뎃점 {c}곳, 버전 {NEW_VER}, 데이터 파일 읽기 추가')
for name in ['style.css', 'desktop.css']:
    shutil.copyfile(SRC / name, DST / name)
    print(f'{name}: 그대로 복사')
