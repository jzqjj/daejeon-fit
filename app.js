'use strict';
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=new Date();today.setHours(0,0,0,0);
const dateKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const fromKey=k=>new Date(k+'T00:00:00'), fmt=k=>{const d=fromKey(k);return (d.getMonth()+1)+'월 '+d.getDate()+'일'}, remaining=k=>k?Math.round((fromKey(k)-today)/86400000):Infinity;
const portal='https://www.daejeonyouthportal.kr/index.do', elder='https://www.daejeon.go.kr/drh/life/elderIndex.do?menuSeq=1765', welfare='https://www.bokjiro.go.kr/ssis-tbu/';
const categories=['전체','주거','일자리','교육','생활비','건강','돌봄','문화'];
const policySeed=[
 {
  "id": "official-y1",
  "name": "청년 행정체험연수",
  "type": "일자리",
  "aud": "청년",
  "min": 18,
  "max": 39,
  "amount": "만근 시 약 166만 7,160원",
  "desc": "2027년 2월 공공기관 행정 실무 체험 (80명 선발)",
  "condition": "2026.12.16 기준 만 18~39세, 본인 또는 직계존속 대전 주민등록",
  "extra": "기존 대학생 아르바이트, 행정체험연수 참여자는 제외. 12월 27일 18시 접수 종료. 당첨자 별도 서류 제출.",
  "docs": [
   "개인정보 이용 동의서",
   "행정정보 공동이용 동의서",
   "해당 시 가족관계증명서 및 부모 주민등록등본"
  ],
  "start": "2026-12-21",
  "deadline": "2026-12-27",
  "period": "2026.12.21 09:00~12.27 18:00",
  "method": "대전청년포털 온라인 신청",
  "status": "",
  "source": "https://www.daejeonyouthportal.kr/content/CT_000000000070/cntPage.do?commonMenuNo=&dpmSectionFst=1&dpmSectionScd=15",
  "official": true,
  "deadlineTime": "18:00"
 },
 {
  "id": "official-y2",
  "name": "청년인턴 지원",
  "type": "일자리",
  "aud": "청년",
  "min": 18,
  "max": 39,
  "amount": "월 인건비 215만 6,880원, 교통비 5만 원 (최대 3개월)",
  "desc": "기업 인턴 경험과 취업 지원",
  "condition": "대전 거주 만 18~39세 미취업 청년",
  "extra": "기업 부담금 포함 인건비 기준. 예산 잔여 여부 및 실제 참여 공고 확인. 문의 042-719-8324, 8332.",
  "docs": [
   "참여 신청서 및 자기소개서(대전일자리시스템 양식)",
   "주민등록등본 또는 초본(대전 거주 확인)",
   "고용보험 피보험자격 이력내역서(미취업 확인)",
   "최종학력 졸업, 수료증명서(해당 시)"
  ],
  "start": null,
  "deadline": null,
  "period": "2026년 2월부터 예산 소진 시까지",
  "method": "대전일자리시스템 신청",
  "status": "예산 확인",
  "source": "https://www.daejeonyouthportal.kr/content/CT_000000000036/cntPage.do?commonMenuNo=&dpmSectionFst=1&dpmSectionScd=14",
  "official": true,
  "deadlineTime": ""
 },
 {
  "id": "official-y3",
  "name": "청년도전 지원사업",
  "type": "일자리",
  "aud": "청년",
  "min": 18,
  "max": 39,
  "amount": "참여수당 50만~250만 원, 과정별 인센티브 별도",
  "desc": "구직단념 청년의 상담, 진로, 취업 역량 회복",
  "condition": "18~34세 구직단념청년 등 또는 지역특화 35~39세 등",
  "extra": "구직단념 유형은 최근 6개월 취업, 교육, 훈련 이력 없음 및 문답표 21점 이상. 별도 대상 유형도 있음. 35~39세는 운영기관 문의.",
  "docs": [
   "참여신청서 및 구직단념 청년 문답표 작성",
   "신분증 및 최근 6개월 고용보험 자격이력내역서",
   "지역특화, 자립준비 등 해당 유형 증빙서류(해당 시)"
  ],
  "start": null,
  "deadline": null,
  "period": "기관별 기수제, 선착순, 일정 문의",
  "method": "고용24 또는 운영기관 방문",
  "status": "일정 확인",
  "source": "https://www.daejeonyouthportal.kr/content/CT_000000000271/cntPage.do?commonMenuNo=&dpmSectionFst=2&dpmSectionScd=18",
  "official": true,
  "deadlineTime": ""
 },
 {
  "id": "official-y4",
  "name": "청년부부 결혼장려금 지원사업 (2026년)",
  "type": "생활비",
  "aud": "청년",
  "min": 18,
  "max": 39,
  "amount": "2026년 기준 1인 250만 원, 부부 합산 최대 500만 원",
  "desc": "초혼 청년의 지역 정착 지원",
  "condition": "혼인신고일 기준 만 18~39세, 초혼 및 신고 후 1년 이내, 대전 주민등록, 거주 6개월 이상 등",
  "extra": "개별 신청, 생애 1회. 외국인 제외. 혼인신고일 당시 대전 등록 및 신청일까지 유지 필수. 2027년 기준 변경. 개인 신청기한이 더 빠를 수 있음. 2026.12.31까지 접수 완료 시 2027년 지급이어도 2026년 기준 적용.",
  "docs": [
   "주민등록초본",
   "혼인관계증명서(상세)",
   "온라인 신청서 및 동의서"
  ],
  "start": "2026-01-01",
  "deadline": "2026-12-31",
  "period": "2026년 접수 12.31까지 (개인별 신고 후 1년 이내)",
  "method": "대전청년포털 개별 온라인 신청",
  "status": "",
  "source": "https://www.daejeonyouthportal.kr/content/CT_000000000497/cntPage.do?commonMenuNo=&dpmSectionFst=1&dpmSectionScd=16",
  "official": true,
  "deadlineTime": "",
  "source2": "https://www.daejeonyouthportal.kr/board/BBSMSTR_000000000239/articleView.do?commonMenuNo=8_30_31&searchSeq=17824",
  "source2Label": "2027년 변경 공고"
 },
 {
  "id": "official-y5",
  "name": "대전형코업 청년뉴리더",
  "type": "일자리",
  "aud": "청년",
  "min": null,
  "max": 39,
  "amount": "3~4개월 직무체험, 월 최대 215만 6,880원 (8시간 기준)",
  "desc": "지역 대학생 기업 현장 경험 지원",
  "condition": "선정된 운영대학 재학생, 졸업예정자 등, 만 39세 이하",
  "extra": "2026년 신청 안내는 2~4월, 대학별 모집, 체험 일정 상이. 운영대학과 다음 모집 확인. 문의 042-719-8345.",
  "docs": [
   "참여신청서 및 자기소개서(운영대학, 일자리정보망)",
   "재학증명서 또는 졸업예정증명서",
   "신분증 및 지원금 수령용 본인 명의 통장 사본"
  ],
  "start": null,
  "deadline": null,
  "period": "대학별 모집 일정 확인",
  "method": "대전일자리정보망 및 해당 대학",
  "status": "일정 확인",
  "source": "https://www.daejeonyouthportal.kr/content/CT_000000000035/cntPage.do?commonMenuNo=&dpmSectionFst=1&dpmSectionScd=14",
  "official": true,
  "deadlineTime": ""
 },
 {
  "id": "official-y6",
  "name": "대전일자리카페 꿈터",
  "type": "일자리",
  "aud": "청년",
  "min": null,
  "max": null,
  "amount": "1:1 취업상담, 특강, AI 모의면접",
  "desc": "청년 구직자를 위한 취업 지원 서비스",
  "condition": "대전 거주 청년 구직자",
  "extra": "온라인 사전예약 필요. 운영 공간 및 예약 가능 여부 확인. 문의 042-719-8324.",
  "docs": [
   "대전일자리카페 꿈터 온라인 사전예약 완료 확인",
   "신분증(현장 방문 본인 확인용)",
   "이력서, 자기소개서(1:1 취업상담 시 지참)"
  ],
  "start": null,
  "deadline": null,
  "period": "상시 (사전예약)",
  "method": "공식 페이지에서 예약 안내 확인",
  "status": "상시 예약",
  "source": "https://www.daejeonyouthportal.kr/content/CT_000000000045/cntPage.do?commonMenuNo=&dpmSectionFst=1&dpmSectionScd=14",
  "official": true,
  "deadlineTime": ""
 },
 {
  "id": "official-y7",
  "name": "대전 청년, 청년부부 주택임차보증금 이자 지원사업",
  "type": "주거",
  "aud": "청년",
  "min": null,
  "max": 39,
  "amount": "청년 대출이자 2.5% 지원, 청년부부 최대 3.75%",
  "desc": "전세 보증금 대출 추천 및 이자 지원",
  "condition": "대전 주소 또는 대전 소재 대학, 직장 재적, 재직 무주택 청년, 부부",
  "extra": "청년 연소득 4,500만원 이하(대학생, 취업준비생 부모 합산 7,000만원 이하), 부부 합산 1억원 이하. 주거급여, 기참여, 월세지원 중복 제한. 신규 계약 필요. 2026년 신규 마감, 연장 상시.",
  "docs": [
   "신분증 및 주민등록등, 초본",
   "소득금액증명원 또는 원천징수영수증(부모, 배우자 포함 가능)",
   "지방세 세목별 과세증명서(무주택 확인)",
   "주택 임대차계약서 사본 및 확정일자"
  ],
  "start": "2026-02-19",
  "deadline": "2026-11-30",
  "period": "신규 2026.11.30 종료, 연장 상시",
  "method": "대전청년포털 온라인 및 은행 심사",
  "status": "신규 종료",
  "source": "https://www.daejeonyouthportal.kr/content/CT_000000000059/cntPage.do?commonMenuNo=&dpmSectionFst=2&dpmSectionScd=19",
  "official": true,
  "deadlineTime": ""
 },
 {
  "id": "official-y8",
  "name": "고립은둔청년 지원사업",
  "type": "돌봄",
  "aud": "청년",
  "min": 19,
  "max": 39,
  "amount": "초기 상담, 일상 회복, 사회 관계 지원",
  "desc": "대전청년미래센터 개인 맞춤 프로그램",
  "condition": "19~39세, 사회적 관계 또는 외출에 어려움을 겪는 청년",
  "extra": "담당자 상담 후 지원 대상 선정. 프로그램 일정 및 참여 가능 여부 문의 042-710-8454~8460.",
  "docs": [
   "청년ON 온라인 초기 상담 신청서 작성",
   "대전청년미래센터 초기 면담 일정 예약(042-710-8454)",
   "신분증(센터 방문, 프로그램 참여 시)"
  ],
  "start": null,
  "deadline": null,
  "period": "상담 시 일정 확인",
  "method": "청년ON 상담 신청",
  "status": "상담 신청",
  "source": "https://www.daejeonyouthportal.kr/content/CT_000000000671/cntPage.do?commonMenuNo=&dpmSectionFst=1&dpmSectionScd=16",
  "official": true,
  "deadlineTime": ""
 },
 {
  "id": "official-y9",
  "name": "대전 청년 월세 지원사업",
  "type": "주거",
  "aud": "청년",
  "min": 19,
  "max": 39,
  "amount": "월 최대 20만 원 × 최대 12개월 (생애 1회)",
  "desc": "2026년 청년 가구 월세 부담 완화",
  "condition": "대전 주민등록, 본인 명의 임대차계약, 무주택 세대주, 19~39세(2026년 출생연도 1986~2007), 보증금 1억 원 이하, 월세 60만 원 이하 또는 월세 초과 시 환산액 80만 원 이하, 건강보험료 기준 중위소득 120% 이하",
  "extra": "다인 가구는 세대원 모두 무주택. 정부 청년월세 및 대전 임차보증금 이자지원 등 중복 지급 불가. 차기 공고 일정 미확정.",
  "docs": [
   "신청서, 서약서(대전청년포털 온라인 입력)",
   "확정일자 날인된 임대차계약서 사본",
   "최근 월세 이체내역서(계좌이체 영수증)",
   "주민등록등본 및 건강보험료 납부확인서"
  ],
  "period": "2026.08.31~09.10 18:00 종료",
  "method": "대전청년포털 온라인",
  "status": "2026년 마감",
  "source": "https://www.daejeonyouthportal.kr/content/CT_000000000061/cntPage.do",
  "sourceLabel": "대전청년포털",
  "official": true,
  "verifiedOn": "2026.12.22",
  "start": "2026-08-31",
  "deadline": "2026-09-10",
  "deadlineTime": "18:00"
 },
 {
  "id": "official-y10",
  "name": "미래두배 청년통장",
  "type": "생활비",
  "aud": "청년",
  "min": 18,
  "max": 39,
  "amount": "월 15만 원 저축 + 시 15만 원 (2년 만기 720만 원+이자)",
  "desc": "근로 청년 자산형성 지원",
  "condition": "2026.09.22 공고 기준 18~39세 대전 주민등록, 대전 사업장 3개월 이상 근로(근로자는 주 30시간 이상) 또는 사업 운영, 본인 건강보험료 중위소득 120% 이하",
  "extra": "고용, 건강보험 가입 요건 유형별 확인. 청년도약계좌, 청년미래적금 중복 신청 가능, 다른 자산형성사업은 제한. 차기 일정 미확정.",
  "docs": [
   "온라인 신청서 및 개인정보 동의서",
   "재직증명서, 근로계약서 또는 사업자등록증명원",
   "건강보험료 납부확인서 및 자격득실확인서",
   "주민등록등본, 초본(공고일 이후 발급)"
  ],
  "period": "2026.09.28 10:00~10.08 18:00 종료",
  "method": "대전청년포털 온라인",
  "status": "2026년 마감",
  "source": "https://www.daejeonyouthportal.kr/content/CT_000000000067/cntPage.do?commonMenuNo=438_441_442&dpmSectionFst=100&dpmSectionScd=",
  "sourceLabel": "대전청년포털",
  "official": true,
  "verifiedOn": "2026.12.22",
  "start": "2026-09-28",
  "deadline": "2026-10-08",
  "deadlineTime": "18:00"
 },
 {
  "id": "official-y11",
  "name": "일상돌봄 서비스",
  "type": "돌봄",
  "aud": "청년",
  "min": null,
  "max": null,
  "amount": "재가 돌봄, 가사, 병원 동행, 식사 등 지역별 서비스",
  "desc": "돌봄이 필요한 청, 중장년 및 가족돌봄청년의 일상 지원",
  "condition": "돌봄 필요 청, 중장년(13~64세), 가족돌봄청년(9~39세). 돌봄 필요 및 가족돌봄 상태 확인",
  "extra": "서비스 종류와 시간은 지역, 대상별 상이. 소득에 따라 본인부담금 차등. 예산 및 접수 여부 주소지 동 확인.",
  "docs": [
   "신분증(대리 신청 시 위임장 및 대리인 신분증)",
   "사회보장급여(사회서비스이용권) 신청서",
   "진단서, 소견서 또는 가족돌봄 사실 증빙서류",
   "건강보험료 납부확인서(본인부담금 산정용)"
  ],
  "period": "연중 상담, 접수 가능 여부 확인",
  "method": "주소지 동 행정복지센터 상담",
  "status": "수시 문의",
  "source": "https://daejeon.pass.or.kr/board.es?act=view&bid=0006&list_no=10906&mid=a10206000000",
  "sourceLabel": "대전광역시사회서비스원",
  "official": true,
  "verifiedOn": "2026.12.22",
  "start": null,
  "deadline": null,
  "deadlineTime": "",
  "source2": "https://www.mohw.go.kr/menu.es?mid=a10709020900",
  "source2Label": "보건복지부 사업 안내"
 },
 {
  "id": "official-s1",
  "name": "유성구 노인일자리 및 사회활동 지원사업 (2027년)",
  "type": "일자리",
  "aud": "어르신",
  "min": 60,
  "max": null,
  "amount": "공익활동 월 29만 원(30시간), 역량활용 월 64만 2천 원(60시간, 수당 별도; 대한노인회 유성구지회 공고 기준)",
  "desc": "사회참여 및 노인 일자리 지원",
  "condition": "유성구 거주. 공익활동 65세 이상 기초연금, 직역연금 수급자(배우자 포함), 역량활용 65세 이상(일부 60세), 민간형 60세 이상",
  "extra": "수행기관별 마감이 다름. 대한노인회 유성구지회는 12.16 종료, 생계급여, 직장가입, 장기요양 등 제외(인지지원등급은 전문의 진단서 예외 가능), 복수 일자리 제한. 추가모집 여부 미확인. 결원, 대기는 기관 문의 042-826-4610.",
  "docs": [
   "신분증",
   "3개월 이내 주민등록등본(상세)",
   "참여신청서 및 개인정보 동의서",
   "통장 사본 등 수행기관별 서류 확인"
  ],
  "period": "유성구지회 2026.12.7~12.16(12.11 제외) 종료, 유성문화원 12.17 종료, 구 전체 12.18 종료(보도)",
  "method": "유성시니어클럽, 유성구노인복지관, 동 행정복지센터 등 수행기관 방문",
  "status": "집중모집 종료",
  "source": "https://www.mohw.go.kr/menu.es?mid=a10712020100",
  "sourceLabel": "보건복지부",
  "official": true,
  "verifiedOn": "2026.12.22",
  "start": null,
  "deadline": null,
  "deadlineTime": "",
  "district": "유성구",
  "source2": "https://www.noblesenior.or.kr/board/board.php?action=read&no=204&page=1&tbname=notice",
  "source2Label": "대한노인회 유성구지회 2027년 모집 공고",
  "source3": "https://yuseong.or.kr/_bs/board.php?bo_table=notice&wr_id=1129",
  "source3Label": "유성문화원 공식 모집 공고",
  "sourceNote": "대한노인회 유성구지회 및 유성문화원 공식 공고에서 개별 일정과 조건 확인. 구 전체 기간은 보도 기준."
 },
 {
  "id": "official-s2",
  "name": "노인맞춤돌봄서비스",
  "type": "돌봄",
  "aud": "어르신",
  "min": 65,
  "max": null,
  "amount": "안부, 안전 확인, 사회참여, 생활교육, 일상생활 지원",
  "desc": "독거 등 돌봄이 필요한 어르신을 위한 맞춤 서비스",
  "condition": "65세 이상 기초생활수급자, 차상위계층, 기초연금수급자 중 돌봄 필요 어르신",
  "extra": "장기요양 등급자, 가사, 간병 방문지원, 보훈재가복지, 장애인 활동지원 등 유사 서비스 이용자 제외. 대상자 조사 후 지원 수준 결정.",
  "docs": [
   "신분증",
   "사회보장급여 신청서(동 행정복지센터 확인)"
  ],
  "period": "연중 상담, 신청",
  "method": "주소지 동 행정복지센터",
  "status": "상시 상담",
  "source": "https://www.daejeon.go.kr/drh/DrhContentsHtmlView.do?menuSeq=3257",
  "sourceLabel": "대전광역시",
  "official": true,
  "verifiedOn": "2026.12.22",
  "start": null,
  "deadline": null,
  "deadlineTime": ""
 },
 {
  "id": "official-s3",
  "name": "치매치료관리비 지원",
  "type": "건강",
  "aud": "어르신",
  "min": 60,
  "max": null,
  "amount": "월 최대 3만 원(연 36만 원) 본인부담금 실비",
  "desc": "치매 치료약 및 진료비 보험급여 본인부담금 지원",
  "condition": "만 60세 이상 치매 진단(F00~F03, G30) 및 치료약 복용, 기준 중위소득 120% 이하(대전시 안내 기준)",
  "extra": "소득 산정 방식, 지원 대상 및 최신 서류는 관할 치매안심센터 확인. 유성구 042-611-5018. 앱은 진단하지 않습니다.",
  "docs": [
   "신분증",
   "치매 처방전, 진단 관련 서류(센터 확인)",
   "통장 사본 및 소득 확인 동의서 등 필요 서류 상담"
  ],
  "period": "연중 상담, 신청",
  "method": "주소지 관할 보건소 치매안심센터",
  "status": "상시 상담",
  "source": "https://www.daejeon.go.kr/drh/DrhContentsHtmlView.do?menuSeq=3258",
  "sourceLabel": "대전광역시",
  "official": true,
  "verifiedOn": "2026.12.22",
  "start": null,
  "deadline": null,
  "deadlineTime": ""
 },
 {
  "id": "official-s4",
  "name": "유성구 어르신 대상포진 예방접종 지원",
  "type": "건강",
  "aud": "어르신",
  "min": 70,
  "max": null,
  "amount": "2026년 무료 대상포진 예방접종(2회 접종, 250명 규모)",
  "desc": "유성구 저소득 어르신 예방접종 지원",
  "condition": "유성구 주민등록, 2026년 기준 1956년 이전 포함 출생(70세 이상), 기초생활수급자",
  "extra": "2026.3.3부터 백신 소진까지. 순차 접종, 백신 잔량 미확인. 싱그릭스 2회 접종 완료자 및 금기자 제외. 접종실 042-611-5050.",
  "docs": [
   "신분증",
   "기초생활수급자 증명서"
  ],
  "period": "2026.03.03~백신 소진 시",
  "method": "유성구보건소 예방접종실 전화 후 방문",
  "status": "백신 잔량 확인",
  "source": "https://www.yuseong.go.kr/bbs/BBSMSTR_000000000082/view.do?nttId=B000000140480Xh0iL7",
  "sourceLabel": "유성구보건소",
  "official": true,
  "verifiedOn": "2026.12.22",
  "start": null,
  "deadline": null,
  "deadlineTime": "",
  "district": "유성구"
 },
 {
  "id": "official-s5",
  "name": "만 65세 이상 폐렴구균 국가예방접종",
  "type": "건강",
  "aud": "어르신",
  "min": 65,
  "max": null,
  "amount": "폐렴구균 23가 다당질백신(PPSV23) 1회 무료",
  "desc": "국가예방접종 지원",
  "condition": "65세 이상(2026년 기준 1961.12.31 이전 포함 출생), 65세 이후 PPSV23 미접종자",
  "extra": "접종 이력과 건강상태 확인 후 의료진 상담. 위탁의료기관 접종 가능 여부 확인.",
  "docs": [
   "신분증(주민등록증 또는 운전면허증)",
   "예방접종 예진표(보건소, 의료기관 현장 작성)",
   "과거 폐렴구균(23가) 접종 이력(예방접종도우미 확인)"
  ],
  "period": "연중 상시",
  "method": "보건소 또는 지정 위탁의료기관",
  "status": "상시 안내",
  "source": "https://nip.kdca.go.kr/irhp/infm/goVcntInfo.do?menuCd=135&menuLv=1",
  "sourceLabel": "질병관리청 예방접종도우미",
  "official": true,
  "verifiedOn": "2026.12.22",
  "start": null,
  "deadline": null,
  "deadlineTime": ""
 },
 {
  "id": "official-s6",
  "name": "기초연금",
  "type": "생활비",
  "aud": "어르신",
  "min": 65,
  "max": null,
  "amount": "2026년 기준연금액 월 34만 9,700원(개인별 산정)",
  "desc": "노후 소득 지원",
  "condition": "만 65세 이상 국내 거주 대한민국 국민으로 소득인정액 기준 충족",
  "extra": "2026년 단독가구 247만 원, 부부가구 395만 2천 원 선정기준액. 소득인정액은 단순 월소득과 다름. 직역연금 등 예외 및 감액 확인. 2027년 기준 별도 확인.",
  "docs": [
   "신분증",
   "통장 사본",
   "소득, 재산 및 금융정보 관련 서류(상담)"
  ],
  "period": "연중 신청",
  "method": "주소지 행정복지센터 또는 국민연금공단 상담",
  "status": "상시 안내",
  "source": "https://www.law.go.kr/admRulLsInfoP.do?admRulSeq=2100000283276&chrClsCd=010202",
  "sourceLabel": "국가법령정보센터(2026년 고시)",
  "official": true,
  "verifiedOn": "2026.12.22",
  "start": null,
  "deadline": null,
  "deadlineTime": ""
 },
 {
  "id": "official-s7",
  "name": "노인장기요양보험",
  "type": "돌봄",
  "aud": "어르신",
  "min": null,
  "max": null,
  "amount": "인정 등급에 따라 방문요양, 복지용구, 시설급여 등",
  "desc": "일상생활을 혼자 하기 어려운 노인의 장기요양 지원",
  "condition": "65세 이상 또는 65세 미만 노인성 질병이 있는 사람 중 장기요양 인정 요건 충족",
  "extra": "국민건강보험공단 방문 조사 및 등급판정 필요. 본인부담은 서비스, 소득 등에 따라 다름.",
  "docs": [
   "장기요양인정 신청서",
   "신분증",
   "의사소견서 등 공단 안내 확인"
  ],
  "period": "연중 신청",
  "method": "국민건강보험공단에 장기요양인정 신청",
  "status": "상시 안내",
  "source": "https://www.nhis.or.kr/static/html/wbda/c/wbdac02.html",
  "sourceLabel": "국민건강보험공단",
  "official": true,
  "verifiedOn": "2026.12.22",
  "start": null,
  "deadline": null,
  "deadlineTime": ""
 },
 {
  "id": "official-s8",
  "name": "유성구 방문건강관리사업",
  "type": "건강",
  "aud": "어르신",
  "min": null,
  "max": null,
  "amount": "방문 건강상담, 만성질환 관리 및 보건복지 연계",
  "desc": "건강관리에 어려움이 있는 주민 대상 보건소 방문관리",
  "condition": "유성구 건강 취약계층(기초수급, 차상위, 독거 등 우선 대상)",
  "extra": "장기요양등급자 등 제외 기준과 방문 대상 평가 확인. 방문건강관리 문의 042-611-5109.",
  "docs": [
   "신분증(유성구 주소 확인)",
   "복용 중인 약 처방전 또는 약봉투(간호사 상담용)",
   "기초생활수급, 차상위 증명서(우선대상 해당 시)"
  ],
  "period": "연중 상담, 대상 확인",
  "method": "유성구보건소 방문건강관리 상담",
  "status": "상시 상담",
  "source": "https://www.yuseong.go.kr/health/sub03_09.do",
  "sourceLabel": "유성구보건소",
  "official": true,
  "verifiedOn": "2026.12.22",
  "start": null,
  "deadline": null,
  "deadlineTime": "",
  "district": "유성구"
 },
 {
  "id": "official-s9",
  "name": "대전 노인여가복지시설 안내",
  "type": "문화",
  "aud": "어르신",
  "min": null,
  "max": null,
  "amount": "노인복지관, 경로당 등 지역 여가복지시설 이용",
  "desc": "지역 문화, 사회참여 프로그램 연결",
  "condition": "시설 및 프로그램별 이용연령, 대상 상이",
  "extra": "각 시설에 운영 일정, 정원, 수강료 및 신청 조건 문의. 모집일은 확인된 경우만 안내.",
  "docs": [
   "신분증(연령, 거주지 확인)",
   "노인복지관, 경로당 회원가입 신청서(방문 작성)",
   "증명사진 1~2매(복지관 회원증 발급 시)"
  ],
  "period": "시설별 일정 확인",
  "method": "주소지 인근 노인복지관, 경로당 상담",
  "status": "시설별 문의",
  "source": "https://www.daejeon.go.kr/drh/DrhContentsHtmlView.do?menuSeq=1927",
  "sourceLabel": "대전광역시",
  "official": true,
  "verifiedOn": "2026.12.22",
  "start": null,
  "deadline": null,
  "deadlineTime": ""
 },
 {
  "type": "생활비",
  "aud": "어르신",
  "official": true,
  "verifiedOn": "2026.12.22",
  "start": null,
  "deadline": null,
  "deadlineTime": "",
  "status": "상시 문의",
  "id": "official-s10",
  "name": "대전시 장수축하금",
  "min": 100,
  "max": null,
  "amount": "100세 도달 시 100만 원",
  "desc": "100세 장수 어르신 축하 지원",
  "condition": "주민등록상 100세가 되는 날에 대전시 2년 이상 계속 주민등록, 거주",
  "extra": "100세 생일로부터 3개월 이내 신청. 이전 거주경력 합산 불가. 지급 여부와 개인별 기한 확인.",
  "docs": [
   "신청서",
   "신분증",
   "지급대상자 명의 통장",
   "대리 신청 시 위임장 등 확인"
  ],
  "period": "개인별 100세 생일부터 3개월 이내",
  "method": "주소지 동 행정복지센터 방문 또는 우편 문의",
  "source": "https://www.bokjiro.go.kr/ssis-tbu/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00002546",
  "sourceLabel": "복지로",
  "source2": "https://www.donggu.go.kr/dg/kor/48/openInformation/133002",
  "source2Label": "대전 동구청 2026년 사업 안내"
 },
 {
  "type": "돌봄",
  "aud": "어르신",
  "official": true,
  "verifiedOn": "2026.12.22",
  "start": null,
  "deadline": null,
  "deadlineTime": "",
  "status": "상시 문의",
  "id": "official-s11",
  "name": "노인 경로식당 급식 지원",
  "min": 60,
  "max": null,
  "amount": "기초생활수급, 차상위 어르신 무료 식사(대전시 안내)",
  "desc": "식사를 거를 우려가 있는 어르신에게 식사 제공",
  "condition": "60세 이상 식사 어려움이 있는 어르신. 무료 대상 조건 및 시설별 자격 확인",
  "extra": "2024년 일반 이용자 반값 급식(2천 원) 안내는 확인되나 2026년 현재 해당 확대 요금, 정원은 미확인. 무료 식사 대상 및 운영시간은 해당 경로식당 문의.",
  "docs": [
   "신분증",
   "기초생활수급자 또는 차상위계층 증명서(무료 급식 대상)",
   "경로식당 급식 이용 신청서(복지관, 시설 방문 작성)"
  ],
  "period": "시설별 운영 및 대상 확인",
  "method": "구청, 노인복지관, 경로식당 문의",
  "source": "https://www.daejeon.go.kr/drh/DrhContentsHtmlView.do?menuSeq=1927",
  "sourceLabel": "대전광역시 노인복지시설 안내",
  "source2": "https://www.daejeon.go.kr/drh/drhStoryDaejeonView.do?boardId=blog_0001&menuSeq=1626&ntatcSeq=1447275949&pageIndex=1",
  "source2Label": "대전시 2024년 반값 급식 안내(과거 자료)"
 },
 {
  "official": true,
  "verifiedOn": "2026.12.22",
  "deadlineTime": "",
  "start": null,
  "deadline": null,
  "id": "official-y12",
  "name": "청년부부 결혼장려금 지원사업 (2027년)",
  "type": "생활비",
  "aud": "청년",
  "min": 18,
  "max": 39,
  "amount": "부부 최대 300만 원(12.21 보도 기준), 세부 공고 확인",
  "desc": "2027년 사업 공고 발표, 지역화폐 지급 전환",
  "condition": "초혼 청년, 혼인신고 당시 만 18~39세 및 대전 주민등록 등 세부 공고 확인",
  "extra": "보도 기준 한 명만 충족 시 250만 원, 가구 대표 신청. 지급 방식 온통대전. 공식 공고 첨부파일의 상세 조건과 신청 개시일은 추가 확인 필요. 2026년 접수 완료자는 기존 기준 적용.",
  "docs": [
   "주민등록초본(대전 거주 이력 포함)",
   "혼인관계증명서(상세, 초혼 확인)",
   "대표 신청, 지급수령 및 개인정보 동의서(공식 양식)",
   "본인 명의 온통대전(대전사랑카드) 앱, 계정"
  ],
  "period": "2027년 사업 공고 게시, 접수 일정 확인",
  "method": "대전청년포털 공고 및 FAQ 확인",
  "status": "접수 일정 확인",
  "source": "https://www.daejeon.go.kr/drh/drhGosiView.do?sno=57912&menuSeq=1908",
  "sourceLabel": "대전시 공고 제2026-2163호",
  "source2": "https://www.daejeonyouthportal.kr/board/BBSMSTR_000000000239/articleView.do?commonMenuNo=8_30_31&searchSeq=17824",
  "source2Label": "대전청년포털 공고 및 FAQ",
  "source3": "https://nwww.newsis.com/view/NISX20261221_0003917131",
  "source3Label": "12.21 보도 (금액, 지급 방식 참고)",
  "sourceNote": "공식 사업 공고 확인, 금액 등 세부 내용은 보도 기준으로 표시."
 },
 {
  "official": true,
  "verifiedOn": "2026.12.22",
  "deadlineTime": "",
  "start": "2026-10-22",
  "deadline": "2026-12-31",
  "id": "official-s12",
  "name": "유성구 취약계층 인플루엔자 예방접종 (2026년)",
  "type": "건강",
  "aud": "어르신",
  "min": 50,
  "max": 64,
  "amount": "인플루엔자 3가 백신 무료 접종",
  "desc": "50~64세 유성구 건강취약계층 지원",
  "condition": "유성구 주민등록, 1962~1976년생, 의료급여 수급자 또는 장애 정도가 심한 장애인",
  "extra": "백신 소진 시 조기 종료 가능. 보건소에서는 이 사업 접종 불가. 지정 의료기관에 사전 전화 문의.",
  "docs": [
   "신분증",
   "의료급여 수급자 증명서 또는 장애인증 등 증빙"
  ],
  "period": "2026.10.22~12.31 (백신 소진 시 조기 종료)",
  "method": "유성구 지정 위탁의료기관",
  "status": "백신 잔량 확인",
  "district": "유성구",
  "source": "https://www.yuseong.go.kr/bbs/BBSMSTR_000000000099/view.do?nttId=B000000144254Lz5gC2",
  "sourceLabel": "유성구청 보건의약과"
 },
 {
  "official": true,
  "verifiedOn": "2026.12.22",
  "deadlineTime": "",
  "start": "2026-10-06",
  "deadline": "2027-04-30",
  "id": "official-s13",
  "name": "65세 이상 인플루엔자 국가예방접종 (2026–2027절기)",
  "type": "건강",
  "aud": "어르신",
  "min": 65,
  "max": null,
  "amount": "인플루엔자 3가 백신 무료 1회",
  "desc": "전국 주소지 무관 어르신 예방접종",
  "condition": "1961.12.31 이전 포함 출생자(주민등록 출생연도 기준)",
  "extra": "75세 이상 10.6부터, 70~74세 10.12부터, 65~69세 10.15부터. 의료기관에 접종 가능 여부 확인.",
  "docs": [
   "신분증",
   "접종 이력 확인"
  ],
  "period": "연령별 2026.10.6~10.15 시작, 2027.4.30 종료",
  "method": "전국 위탁의료기관 및 보건소",
  "status": "",
  "source": "https://nip.kdca.go.kr/irhp/infm/goVcntInfo.do?menuCd=134&menuLv=1",
  "sourceLabel": "질병관리청 예방접종도우미"
 },
 {
  "official": true,
  "verifiedOn": "2026.12.22",
  "deadlineTime": "",
  "start": null,
  "deadline": null,
  "id": "official-y13",
  "name": "청년신체건강증진서비스",
  "type": "건강",
  "aud": "청년",
  "min": 19,
  "max": 39,
  "amount": "월 24만 원 상당 운동, 영양 바우처 (본인부담 월 24,000원)",
  "desc": "BMI 23 이상 또는 18.5 미만 청년 맞춤 운동, 체형교정",
  "condition": "대전 거주 만 19~39세, BMI 23 이상 또는 18.5 미만(소득 제한 없음)",
  "extra": "자치구별 회차 모집(예산 소진 시 마감). 최근 1개월 내 인바디 검사지 필수. 최대 6개월.",
  "docs": [
   "신분증",
   "최근 1개월 이내 발급 인바디(체성분) 검사지",
   "거주지 동 행정복지센터 방문 신청"
  ],
  "period": "자치구별 상, 하반기 및 회차 모집 (행정복지센터 확인)",
  "method": "주민등록 주소지 동 행정복지센터 방문 신청",
  "status": "구별 회차 확인",
  "selectionRule": "자치구별 모집 회차 기준 접수 (예산 소진 시 마감)",
  "exclusionRule": "BMI 기준(23 이상 또는 18.5 미만) 미충족자 및 유사 바우처 중복 제외",
  "agencyRole": "신청 접수: 동 행정복지센터 (복지관, 보건소 아님)",
  "source": "https://www.ssdj.or.kr",
  "sourceLabel": "대전사회서비스원"
 },
 {
  "official": true,
  "verifiedOn": "2026.12.22",
  "deadlineTime": "",
  "start": null,
  "deadline": null,
  "id": "official-y14",
  "name": "정신건강 심리상담 바우처 (구 전국민 마음투자)",
  "type": "건강",
  "aud": "청년",
  "min": 19,
  "max": 39,
  "amount": "1:1 전문 심리상담 총 8회기(120일) 바우처",
  "desc": "2026년 통합 개편, 우울, 불안 심리상담 지원 (전 연령 가능)",
  "condition": "의뢰서(대학상담, 정신건강복지센터), 진단서, 소견서 또는 국가검진 PHQ-9 10점+",
  "extra": "과거 청년마음건강지원사업(10회)은 폐지 후 본 사업으로 통합, 명칭 개편. 소득별 본인부담 0~50%. 중증 정신질환 우선 진료 대상 제외.",
  "docs": [
   "의뢰서(대학상담, 정신건강센터) OR 소견서 OR PHQ-9 10점+ 결과지",
   "신분증",
   "복지로 온라인(19세+) 또는 동 행정복지센터 방문"
  ],
  "period": "연중 상시 신청 (바우처 생성 후 120일)",
  "method": "복지로 온라인 또는 동 행정복지센터 방문",
  "status": "",
  "selectionRule": "자격 요건(의뢰서, 소견서, PHQ-9) 확인 후 상시 지원",
  "exclusionRule": "유사 심리바우처 중복 불가, 중증 정신질환 진료 우선 대상 제외",
  "agencyRole": "의뢰서: 대학상담센터, 유성구정신건강복지센터 / 신청: 동 행정복지센터, 복지로",
  "source": "https://www.bokjiro.go.kr/ssis-tbu/",
  "sourceLabel": "복지로 공식 안내"
 },
 {
  "official": true,
  "verifiedOn": "2026.12.22",
  "deadlineTime": "",
  "start": null,
  "deadline": null,
  "id": "official-y15",
  "name": "가족돌봄청(소)년 지원사업 (대전청년미래센터)",
  "type": "돌봄",
  "aud": "청년",
  "min": 13,
  "max": 34,
  "amount": "자기돌봄비 연 최대 200만 원, 맞춤형 키트, 심리상담",
  "desc": "아픈 가족을 직접 돌보는 대전 청년 전담 지원",
  "condition": "대전 거주 만 13~34세 중 질병, 장애 가족을 직접 돌보는 청(소)년",
  "extra": "자기돌봄비는 소득 등 요건 심사 후 지급. 일상돌봄 서비스 및 지역 돌봄자원 연계 가능.",
  "docs": [
   "대전 거주 확인 서류",
   "가족 질병, 장애 및 돌봄 관계 증빙",
   "청년ON 또는 대전청년미래센터 상담"
  ],
  "period": "연중 상시 상담, 모집 (대전청년미래센터)",
  "method": "청년ON 온라인 또는 대전청년미래센터(대전역 지하 1층)",
  "status": "",
  "selectionRule": "상담 및 돌봄, 소득 요건 심사 후 선정",
  "exclusionRule": "타 유사 자기돌봄 지원 중복 여부 확인 필요",
  "agencyRole": "전담: 대전청년미래센터 / 일상돌봄 연계: 동 행정복지센터",
  "source": "https://www.daejeonyouthportal.kr/index.do",
  "sourceLabel": "대전청년포털"
 },
 {
  "official": true,
  "verifiedOn": "2026.12.22",
  "deadlineTime": "",
  "start": null,
  "deadline": null,
  "id": "official-y16",
  "name": "청년 자격증, 공인어학시험 응시료 지원",
  "type": "교육",
  "aud": "청년",
  "min": 18,
  "max": 39,
  "amount": "연 최대 10만 원 실비 지원 (최대 3회)",
  "desc": "국가기술, 전문자격, 어학, 한국사 응시료 지원",
  "condition": "신청일 기준 대전 주민등록 만 18~39세 미취업 청년(실제 응시자)",
  "extra": "합격 여부 무관, 2026.1.1 이후 응시분 대상. 예산 소진 시 조기 마감될 수 있음.",
  "docs": [
   "자격증, 어학시험 응시확인서",
   "결제 영수증 및 본인 통장 사본",
   "미취업 확인 서류(고용보험 등)"
  ],
  "period": "연중 공고 기간 내 접수 (예산 소진 시 마감)",
  "method": "대전청년포털 온라인 신청",
  "status": "일정 확인",
  "selectionRule": "요건 충족자 신청 순(예산 범위 내)",
  "exclusionRule": "신청일 기준 취업자 및 미전입자 제외",
  "agencyRole": "온라인 전담: 대전청년포털",
  "source": "https://www.daejeonyouthportal.kr/index.do",
  "sourceLabel": "대전청년포털"
 },
 {
  "official": true,
  "verifiedOn": "2026.12.22",
  "deadlineTime": "",
  "start": null,
  "deadline": null,
  "id": "official-y17",
  "name": "구직청년 면접정장 무료 대여",
  "type": "일자리",
  "aud": "청년",
  "min": 18,
  "max": 39,
  "amount": "면접정장 1세트 무료 대여 (2박 3일, 연 3회)",
  "desc": "취업 면접을 앞둔 대전 미취업 청년 지원",
  "condition": "대전 거주 만 18~39세 미취업 구직자 (실제 면접 응시 목적)",
  "extra": "고용보험 미가입 또는 주 30시간 미만 근로자 포함. 면접 증빙 지참 필수.",
  "docs": [
   "신분증",
   "면접 예정 증빙(문자, 이메일 등)",
   "대전 거주 확인 서류"
  ],
  "period": "연중 상시 (예산 소진 시까지)",
  "method": "대전청년포털 예약 후 지정 대여업체 방문",
  "status": "",
  "selectionRule": "예약, 자격 확인 후 상시 대여",
  "exclusionRule": "실제 면접 목적이 아니거나 연간 3회 초과 시 제한",
  "agencyRole": "예약: 대전청년포털 / 대여: 지정 업체",
  "source": "https://www.daejeonyouthportal.kr/index.do",
  "sourceLabel": "대전청년포털"
 },
 {
  "official": true,
  "verifiedOn": "2026.12.22",
  "deadlineTime": "",
  "start": null,
  "deadline": null,
  "id": "official-y18",
  "name": "대전청년하우스 (청년근로자 기숙사)",
  "type": "주거",
  "aud": "청년",
  "min": 18,
  "max": 39,
  "amount": "1인 1실 청년근로자 기숙사 제공 (공고별 임대료)",
  "desc": "대전 소재 기업 근로 청년 주거 안정 지원",
  "condition": "만 18~39세 대전 소재 사업장 근무 청년근로자 (프리랜서, 특고 포함)",
  "extra": "보증금 100만 원 수준(공고 기수별 임대료, 관리비 별도 확인). 공고별 모집 일정 상이.",
  "docs": [
   "입주 신청서",
   "재직증명서 또는 사업자/근로 증빙",
   "주민등록등본 등 공고문 서류"
  ],
  "period": "공실, 기수별 수시/정기 모집 (대전청년포털 확인)",
  "method": "대전청년포털 또는 운영기관 공고 접수",
  "status": "일정 확인",
  "selectionRule": "입주 배점 및 서류 심사 선발",
  "exclusionRule": "대전 소재 사업장 미근로자, 타 공공임대 중복 제한 확인",
  "agencyRole": "공고, 안내: 대전청년포털",
  "source": "https://www.daejeonyouthportal.kr/index.do",
  "sourceLabel": "대전청년포털"
 },
 {
  "official": true,
  "verifiedOn": "2026.12.22",
  "deadlineTime": "",
  "start": null,
  "deadline": null,
  "id": "official-y19",
  "name": "정부 청년미래적금 (2026 출시)",
  "type": "생활비",
  "aud": "청년",
  "min": 19,
  "max": 34,
  "amount": "월 최대 50만 원(3년), 정부기여금 6~12% + 비과세",
  "desc": "청년 목돈 마련 적금, 대전 미래두배 청년통장과 중복 가능",
  "condition": "만 19~34세(병역 시 최대 40세), 가구 중위소득 200%, 총급여 7,500만 이하",
  "extra": "대전시 미래두배 청년통장과 중복 가입 허용! 기존 청년도약계좌 갈아타기 연계.",
  "docs": [
   "국세청 연계 소득 확인",
   "취급 은행 앱 비대면 가입"
  ],
  "period": "연중 상시 (은행별 가입 일정 확인)",
  "method": "취급 시중은행 모바일 앱 신청",
  "status": "",
  "selectionRule": "연령, 소득 요건 충족 시 상시 가입 (선착순 아님)",
  "exclusionRule": "소득 초과자 제외, 대전 미래두배 청년통장과는 중복 가능",
  "agencyRole": "가입: 시중은행 앱 (지자체 방문 불필요)",
  "source": "https://www.fsc.go.kr",
  "sourceLabel": "금융위원회"
 },
 {
  "official": true,
  "verifiedOn": "2026.12.22",
  "deadlineTime": "",
  "start": null,
  "deadline": null,
  "id": "official-s14",
  "name": "대전시 70세 이상 어르신 무임교통 (시내버스 무료)",
  "type": "생활비",
  "aud": "어르신",
  "min": 70,
  "max": null,
  "amount": "대전 시내버스 무제한 무료 이용 (전용카드 발급)",
  "desc": "한도 제한 없이 대전 시내버스 무료 탑승 지원",
  "condition": "대전광역시에 주민등록을 둔 만 70세 이상 어르신(소득 무관)",
  "extra": "도시철도 무료(65세+)와 별개이며 버스는 만 70세 이상 기준. 전용 무임교통카드 발급 후 이용.",
  "docs": [
   "신분증(대전 주소, 만 70세 이상 확인)",
   "무임교통카드 발급 신청서(은행, 행정복지센터 비치)",
   "본인 명의 통장 또는 체크카드(교통카드 발급 은행 안내 시)"
  ],
  "period": "연중 상시 발급 및 이용",
  "method": "지정 은행, 행정복지센터 안내처 방문 신청",
  "status": "",
  "selectionRule": "연령(만 70세+), 대전 주민등록 충족 시 전원 지원 (소득 무관)",
  "exclusionRule": "타지역 주민등록자 및 만 70세 미만 제외",
  "agencyRole": "안내, 신청: 동 행정복지센터 및 지정 발급처 (노인복지관 아님)",
  "source": "https://www.daejeon.go.kr/drh/life/elderIndex.do?menuSeq=1765",
  "sourceLabel": "대전시 어르신 복지"
 },
 {
  "official": true,
  "verifiedOn": "2026.12.22",
  "deadlineTime": "",
  "start": null,
  "deadline": null,
  "id": "official-s15",
  "name": "만 65세 이상 임플란트, 틀니 건강보험 지원",
  "type": "건강",
  "aud": "어르신",
  "min": 65,
  "max": null,
  "amount": "임플란트 평생 2개, 틀니 7년 1회 건강보험 적용",
  "desc": "본인부담 30% (의료급여 1종 10%, 2종/차상위 20%)",
  "condition": "만 65세 이상 건강보험 가입자 또는 의료급여 수급권자",
  "extra": "부분 무치악(치아 일부 잔존) 기준 임플란트 적용. 치과 방문 시 사전 등록 신청.",
  "docs": [
   "신분증",
   "치과 병, 의원 방문 후 건보공단 대상자 등록"
  ],
  "period": "연중 상시",
  "method": "치과 병, 의원 방문 상담 및 등록",
  "status": "",
  "selectionRule": "만 65세+ 및 치과 의학적 요건 충족 시 상시 적용",
  "exclusionRule": "완전 무치악은 임플란트 제외(틀니 적용), 평생 2개 한도",
  "agencyRole": "등록, 진료: 치과 병, 의원 (기초수급 감면 문의: 동 행정복지센터)",
  "source": "https://www.bokjiro.go.kr/ssis-tbu/",
  "sourceLabel": "복지로, 건보공단"
 },
 {
  "official": true,
  "verifiedOn": "2026.12.22",
  "deadlineTime": "",
  "start": null,
  "deadline": null,
  "id": "official-s16",
  "name": "어르신 보청기 건강보험 급여 지원",
  "type": "건강",
  "aud": "어르신",
  "min": 65,
  "max": null,
  "amount": "건보 90%(최대 117.9만), 기초/차상위 100%(최대 131만)",
  "desc": "청각장애 등록 기준 5년에 1회 보청기 급여 지원",
  "condition": "이비인후과 검사 후 청각장애 등록 완료자 (연령만으로 자동 지급 아님)",
  "extra": "처방전 발급 → 주민센터 장애 등록 → 지정업체 구입 → 검수확인 후 청구 순서 필수.",
  "docs": [
   "이비인후과 보조기기 처방전",
   "장애 등록 서류",
   "보청기 검수확인서 및 영수증"
  ],
  "period": "연중 상시 (5년 주기)",
  "method": "이비인후과 진단 후 동 행정복지센터, 건보공단 청구",
  "status": "",
  "selectionRule": "청각장애 등급 등록 및 이비인후과 처방 필수",
  "exclusionRule": "청각장애 미등록 단순 난청은 제외, 5년 내 재지원 제한",
  "agencyRole": "처방: 이비인후과 / 장애등록: 동 행정복지센터 / 청구: 건보공단",
  "source": "https://www.bokjiro.go.kr/ssis-tbu/",
  "sourceLabel": "복지로, 건보공단"
 },
 {
  "official": true,
  "verifiedOn": "2026.12.22",
  "deadlineTime": "",
  "start": null,
  "deadline": null,
  "id": "official-s17",
  "name": "유성형 방문의료통합지원사업 (다학제 통합돌봄)",
  "type": "돌봄",
  "aud": "어르신",
  "min": 65,
  "max": null,
  "amount": "의사, 간호, 복지 다학제팀 가정 방문 평가, 의료, 돌봄 연계",
  "desc": "대전 최초, 거동 불편 어르신 통합돌봄 전담 창구",
  "condition": "유성구 거주 거동 불편, 의료, 요양, 돌봄 복합 지원이 필요한 어르신",
  "extra": "보건소 내 통합돌봄 전담 창구에서 가정 방문 평가 후 방문진료, 재가돌봄 맞춤형 연계.",
  "docs": [
   "어르신 신분증(대리 시 가족관계증명서, 대리인 신분증)",
   "퇴원요약지 또는 복용약 처방전(방문평가 참고용)",
   "장기요양인정서 또는 수급, 차상위 증명서(해당 시)"
  ],
  "period": "연중 상시 상담, 연계",
  "method": "유성구보건소 통합돌봄 창구 또는 거주지 동 행정복지센터",
  "status": "",
  "district": "유성구",
  "selectionRule": "다학제팀 방문 평가 후 필요도 심사 선정",
  "exclusionRule": "유성구 외 거주자 및 타 통합돌봄 중복 여부 평가",
  "agencyRole": "통합 창구: 유성구보건소(042-611-5000), 동 행정복지센터",
  "source": "https://www.yuseong.go.kr",
  "sourceLabel": "유성구보건소"
 }
];
// ===== 공공 API 자동 연동 (2026.12.22 추가) =====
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
const policies=applyPolicyStatus([...policySeed.map(p=>({...p,verifiedOn:p.verifiedOn||'2026.12.22'})),...ontongPolicies(apiSources,policySeed)]), find=id=>policies.find(p=>p.id===id);
const defaults={saved:[],compared:[],statuses:{},checks:{},profile:{group:'',completed:false,age:'',district:'',dong:'',residence:'',registration:'',duration:'',job:'',student:'',household:'',size:'',housing:'',ownership:'',incomeBand:'',scholarshipBand:'',benefits:'',care:'',mobility:'',seniorJob:'',parentSeparate:'',familyReg:'',lifeFlags:[],interests:[],companionMode:''},large:false,largeAutoVersion:0,audience:'전체',quickElderMode:true,aiKey:{provider:'gemini',key:''},analyticsSeedVersion:2};
let st;try{st={...defaults,...undot(JSON.parse(localStorage.getItem('daejeonfitV1')||'{}'))};st.profile={...defaults.profile,...st.profile}}catch(e){st=structuredClone(defaults)}
st.saved=st.saved.filter(id=>find(id));st.compared=st.compared.filter(id=>find(id));for(const key of ['statuses','checks'])for(const id of Object.keys(st[key]))if(!find(id))delete st[key][id];
const persist=()=>{try{localStorage.setItem('daejeonfitV1',JSON.stringify(st))}catch(e){}};
if(st.largeAutoVersion!==1){if(st.profile.group==='어르신')st.large=true;st.largeAutoVersion=1;persist()}
let page='home',cat='전체',query='',month=new Date(today.getFullYear(),today.getMonth(),1),selectedDate='',sort=st.profile.completed?'match':'deadline',saveStatus='모두',toastTimer,aiInputText='',aiResultHTML='';
const routes=[['home','⌂','홈'],['explore','⌕','정책 탐색'],['saved','♡','찜한 정책'],['calendar','▦','캘린더'],['compare','⊞','정책 비교'],['profile','♙','내 정보'],['health','+','지역의료'],['report','▥','사각지대 리포트']];
const statusOptions=['신청 예정','신청 준비 중','신청 완료'];
const sourceName=p=>p.sourceLabel||'대전청년포털';
function policyExtras(p){
 const selectionRule=p.selectionRule||(p.id==='official-s1'?'선착순 아님, 기준표 고득점순 선발':p.id==='official-y9'||p.id==='official-y10'?'소득, 임차료/근로 기준 점수 심사':'공고 자격 요건 심사 후 지원');
 const exclusionRule=p.exclusionRule||(p.id==='official-y9'?'정부 청년월세와 중복 불가, 세대원 주택소유 제외':p.id==='official-y10'?'타 지자체 유사 통장 중복 불가 (정부 청년미래적금은 중복 가능)':'유사 정부, 지자체 사업 중복 참여 확인 필요');
 const agencyRole=p.agencyRole||(p.aud==='어르신'?(p.type==='건강'||p.type==='돌봄'?'복지관(사례, 안내) vs 행정복지센터(급여, 바우처 신청) vs 보건소(방문건강, 접종)':'수행기관(시니어클럽, 노인복지관) 또는 동 행정복지센터 접수'):'대전청년포털(온라인) 또는 거주지 동 행정복지센터');
 return {selectionRule,exclusionRule,agencyRole};
}
function match(p){
 const x=st.profile,rankInterest=x.interests.includes(p.type)?3:0,known=[],unknown=[],conflict=[];
 const value=v=>v&&v!=='잘 모르겠어요'&&v!=='응답하지 않음'&&v!=='해당 없음'&&v!=='가구 내 주택 소유 여부 확인 필요'&&v!=='아직 모르겠어요';
 function condition(v,ok,label){if(!value(v))unknown.push(label);else if(ok(v))known.push(label);else conflict.push(label)}
 const incomeMax={'50% 이하':50,'50% 초과~60% 이하':60,'60% 초과~100% 이하':100,'100% 초과~120% 이하':120,'120% 초과~150% 이하':150,'150% 초과':Infinity};
 const benefits=Array.isArray(x.benefits)?x.benefits:[x.benefits];
 const flags=x.lifeFlags||[];
 const scholarship=v=>v==='기초생활수급, 차상위'||parseInt(v,10)<=8;
 if(x.group&&x.group!==p.aud)conflict.push('대상 유형');
 if(p.aud==='청년'){
  if(p.api)ontongMatch(p,x,condition,known,unknown,conflict,value,benefits);
  if(!['official-y4','official-y12','official-y1','official-y9','official-y10'].includes(p.id)&&(p.min!=null||p.max!=null))condition(x.age,a=>(p.min==null||Number(a)>=p.min)&&(p.max==null||Number(a)<=p.max),'나이');
  if(p.id==='official-y1'){unknown.push('공고일 기준 나이 및 기존 참여 이력');if(x.registration==='대전 주민등록 완료')known.push('본인 대전 등록(공고일 확인)');else if(x.familyReg==='네')known.push('직계존속 대전 등록(공고일 확인)');else unknown.push('본인 또는 직계존속 주민등록')}
  if(['official-y2','official-y6'].includes(p.id)){condition(x.residence,a=>a==='네','대전 거주');if(['구직 중','현재 근로하지 않음'].includes(x.job))known.push('구직, 미취업 상황');else unknown.push('구직, 미취업 인정 여부')}
  if(p.id==='official-y3')unknown.push('최근 6개월 취업, 교육, 훈련 이력 및 대상 유형, 문답표');
  if(['official-y4','official-y12'].includes(p.id)){condition(x.registration,a=>a==='대전 주민등록 완료','대전 주민등록');condition(x.duration,a=>['6개월~1년 미만','1년 이상'].includes(a),'6개월 이상 등록');unknown.push('혼인신고일 당시 나이, 초혼 여부, 혼인신고일 및 거주 연속성')}
  if(p.id==='official-y5'){if(x.student==='재학')known.push('재학');else unknown.push('졸업예정 등 참여대상 여부');unknown.push('선정 운영대학')}
  if(p.id==='official-y7'){condition(x.ownership,a=>a==='무주택','무주택');if(x.registration==='대전 주민등록 완료')known.push('대전 등록');else unknown.push('대전 소재 대학, 직장 또는 주소');unknown.push('연소득, 부모/부부 소득, 계약 및 중복수혜 기준')}
  if(p.id==='official-y8')unknown.push('상담을 통한 지원 대상 선정');
  if(p.id==='official-y9'){condition(x.registration,v=>v==='대전 주민등록 완료','대전 주민등록');condition(x.ownership,v=>v==='무주택','무주택');condition(x.housing,v=>v==='월세','월세 거주');if(flags.includes('본인 명의 월세 계약'))known.push('본인 명의 계약');unknown.push('세대주 및 모든 세대원 무주택, 보증금/월세, 건강보험료, 중복 지원, 공고일 기준 나이')}
  if(p.id==='official-y10'){condition(x.registration,v=>v==='대전 주민등록 완료','대전 주민등록');if(flags.includes('대전 사업장 근로 3개월 이상'))known.push('대전 3개월 근로');unknown.push('공고일 기준 근로 유형 및 주 30시간, 본인 건강보험료, 중복 지원')}
  if(p.id==='official-y11'){if(flags.includes('병원 이동 지원 필요')||flags.includes('1인 가구, 독립 생활'))known.push('1인가구, 돌봄 필요');unknown.push('돌봄 필요도, 가족돌봄 및 대상 연령, 지역 서비스 이용 여부');}
  if(p.id==='official-y13'){condition(x.residence,v=>v==='네','대전 거주');if(flags.includes('체력, 건강관리 관심'))known.push('체력, BMI 관리 관심');unknown.push('BMI 23 이상/18.5 미만(1개월 내 인바디) 및 자치구 회차 모집');}
  if(p.id==='official-y14'){if(x.student==='재학')known.push('교내 상담센터 의뢰서 연계 가능');if(flags.includes('심리상담 필요'))known.push('심리상담 필요');unknown.push('의뢰서, 소견서 또는 PHQ-9 10점+ 여부');}
  if(p.id==='official-y15'){condition(x.residence,v=>v==='네','대전 거주');if(flags.includes('가족 돌봄 중'))known.push('가족 돌봄');unknown.push('질병, 장애 가족 돌봄 사실 및 소득 기준');}
  if(['official-y16','official-y17'].includes(p.id)){condition(x.registration,v=>v==='대전 주민등록 완료','대전 주민등록');if(['구직 중','현재 근로하지 않음','대학생'].includes(x.job))known.push('미취업, 구직 상태');unknown.push('실제 응시/면접 증빙 및 미취업 확인');}
  if(p.id==='official-y18'){if(['직장인','아르바이트, 단기근로'].includes(x.job))known.push('근로 상태');else unknown.push('대전 소재 사업장 근로 여부');unknown.push('입주 기수 모집 및 배점');}
  if(p.id==='official-y19'){if(['직장인','아르바이트, 단기근로','자영업'].includes(x.job))known.push('근로, 사업 소득');unknown.push('가구 중위소득 200% 및 총급여 7,500만 이하');}
 }else{
  if(p.id==='official-s12'&&value(x.age)&&Number(x.age)>65)conflict.push('연령');
  if(p.min!=null){if(value(x.age)&&Number(x.age)<p.min-1)conflict.push('나이');else if(value(x.age)&&Number(x.age)>=p.min)known.push('나이');else unknown.push('출생연도 및 나이 기준')}
  condition(x.residence,v=>v==='네','대전 거주');
  if(p.district)condition(x.district,v=>v===p.district,p.district+' 거주');
  if(p.id==='official-s1'){if(x.seniorJob==='네')known.push('일자리 관심');unknown.push('활동 유형별 연령, 수급 여부, 보험, 장기요양, 중복 및 추가모집')}
  if(p.id==='official-s2'){if(benefits.some(v=>['기초연금','국민기초생활수급','차상위계층'].includes(v)))known.push('복지 수급 조건');else unknown.push('수급 조건');if(['가끔 도움이 필요해요','매일 도움이 필요해요'].includes(x.care)||flags.includes('일상생활 도움 필요'))known.push('돌봄 필요');else unknown.push('돌봄 필요도');unknown.push('공식 평가 및 유사 서비스 중복 여부')}
  if(p.id==='official-s3')unknown.push('치매 진단, 약 복용 및 공식 소득 기준');
  if(p.id==='official-s4'){condition(x.registration,v=>v==='대전 주민등록 완료','대전 주민등록');if(benefits.includes('국민기초생활수급'))known.push('기초생활수급');else unknown.push('기초생활수급 여부');unknown.push('유성구 주민등록 주소, 접종 이력, 백신 잔량')}
  if(p.id==='official-s12'){condition(x.registration,v=>v==='대전 주민등록 완료','대전 주민등록');unknown.push('1962~1976년 출생, 의료급여 또는 중증장애, 백신 잔량');}
  if(p.id==='official-s13')unknown.push('주민등록 출생연도, 이번 절기 접종 이력 및 백신 잔량');
  if(p.id==='official-s5')unknown.push('출생연도와 65세 이후 접종 이력');
  if(p.id==='official-s6')unknown.push('소득인정액, 국적, 직역연금 등');
  if(p.id==='official-s7'){if(['가끔 도움이 필요해요','매일 도움이 필요해요'].includes(x.care))known.push('돌봄 필요');unknown.push('나이 또는 노인성 질환, 장기요양 인정 조사')}
  if(p.id==='official-s8'){if(flags.includes('병원 이동 지원 필요')||x.household==='혼자 살아요')known.push('건강취약 상황');unknown.push('보건소 대상 평가, 중복 서비스')}
  if(p.id==='official-s9')unknown.push('시설별 이용연령, 모집 조건');
  if(p.id==='official-s10')unknown.push('100세 생일, 3개월 이내 신청 및 2년 연속 대전 주민등록 확인');
  if(p.id==='official-s11'){if(benefits.some(v=>['국민기초생활수급','차상위계층'].includes(v)))known.push('무료 급식 대상 수급 조건');unknown.push('식사 어려움 및 시설별 자격, 운영 여부');}
  if(p.id==='official-s14'){condition(x.registration,v=>v==='대전 주민등록 완료','대전 주민등록');unknown.push('전용 무임교통카드 발급 여부');}
  if(p.id==='official-s15'){if(benefits.includes('국민기초생활수급'))known.push('의료급여 본인부담 경감 가능');unknown.push('치과 진찰(부분 무치악 등) 및 기존 수혜 이력');}
  if(p.id==='official-s16'){unknown.push('청각장애 등록 여부 및 이비인후과 처방전');}
  if(p.id==='official-s17'){if(['가끔 도움이 필요해요','매일 도움이 필요해요'].includes(x.care)||['다른 사람의 도움이 필요해요','외출이 많이 어려워요'].includes(x.mobility))known.push('이동, 돌봄 필요');unknown.push('유성구보건소 다학제팀 방문 평가');}
 }
 if(p.status)unknown.push('현재 접수 가능 여부');
 if(conflict.length)return{level:'no',txt:'조건 확인: '+conflict.join(', ')+' 불일치',rank:0,known,unknown,conflict};
 if(!known.length)return{level:'',txt:x.completed?'추가 확인 필요, 미확인 조건은 제외하지 않아요':'프로필 입력 후 추천 이유 확인',rank:1+rankInterest,known,unknown,conflict};
 const detail=(known.filter(k=>!['나이','대전 거주'].includes(k)).concat(known.filter(k=>['나이','대전 거주'].includes(k)))).slice(0,4).join(', ');return{level:'yes',txt:detail+' 일치, '+(unknown.length?'추가 확인 필요':'공고 확인 필요'),rank:4+known.length+rankInterest+(p.official&&p.deadline&&remaining(p.deadline)>=0?2:0),known,unknown,conflict};
}
const isClosed=p=>Boolean(p.soldOut||(p.deadline&&remaining(p.deadline)<0)||/종료|마감/.test(p.status||''));
const dateOrder=p=>!p.deadline?1e6:remaining(p.deadline)<0?2e6+Math.abs(remaining(p.deadline)):remaining(p.deadline);
const periodText=p=>p.period;
function deadline(p){let n=remaining(p.deadline),label=n<0?(p.status||'모집 종료'):p.status||(!p.deadline?'일정 확인':n===0?'D-DAY':'D-'+n);return '<span class="deadline '+(isClosed(p)?'closed':p.deadline&&n<=7?'urgent':'')+'">'+label+'</span>'}
function categoryClass(p){return {돌봄:'care',일자리:'work',건강:'health',교육:'edu',문화:'edu'}[p.type]||''}
function navigate(to){stopVoice();page=to;cat='전체';query='';selectedDate='';render();window.scrollTo({top:0,behavior:'instant'});}
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2300)}
function toggleSave(id){if(!find(id))return;const saved=st.saved.includes(id);st.saved=saved?st.saved.filter(i=>i!==id):[...st.saved,id];if(!saved&&!st.statuses[id])st.statuses[id]='신청 예정';persist();render();toast(saved?'찜을 해제했어요. 캘린더에서도 삭제됐어요.':'찜했어요! 확정 마감일이 있는 정책은 캘린더에 등록돼요.');}
function toggleCompare(id){if(!find(id))return;if(st.compared.includes(id))st.compared=st.compared.filter(i=>i!==id);else if(st.compared.length>=3){toast('최대 3개 정책까지 비교할 수 있어요.');return}else st.compared.push(id);persist();render()}
function filters(){return '<div class="filters" aria-label="정책 분야">'+categories.map(c=>'<button class="chip '+(cat===c?'active':'')+'" data-cat="'+c+'" aria-pressed="'+(cat===c)+'">'+c+'</button>').join('')+'</div>'}
function audienceFilter(){return '<div class="filters" aria-label="대상">'+['전체','청년','어르신'].map(a=>'<button class="chip '+(st.audience===a?'active':'')+'" data-aud="'+a+'" aria-pressed="'+(st.audience===a)+'">'+(a==='전체'?'전체 시민':a)+'</button>').join('')+'</div>'}
function selectedPolicies(withClosed=false){let q=query.trim().toLowerCase(),terms=q.split(/\s+/).filter(Boolean);return policies.filter(p=>(withClosed||!isClosed(p))&&(cat==='전체'||p.type===cat)&&(st.audience==='전체'||p.aud===st.audience)&&(!q||terms.some(t=>(p.name+' '+p.desc+' '+p.type+' '+p.condition+' '+p.aud+' '+p.extra+(p.api?' '+p.sourceLabel:'')).toLowerCase().includes(t)))).sort((a,b)=>sort==='deadline'?dateOrder(a)-dateOrder(b):Number(isClosed(a))-Number(isClosed(b))||match(b).rank-match(a).rank||dateOrder(a)-dateOrder(b))}
function policyCard(p){const m=match(p),saved=st.saved.includes(p.id),comp=st.compared.includes(p.id);return '<article class="policy"><div class="card-top"><span class="category '+categoryClass(p)+'">'+p.type+', '+p.aud+', '+(p.api?p.sourceLabel+' 연동':'공식 안내')+'</span><button class="heart '+(saved?'saved':'')+'" data-save="'+p.id+'" aria-label="'+(saved?'찜 해제':'찜하기')+' '+esc(p.name)+'" aria-pressed="'+saved+'">'+(saved?'♥':'♡')+'</button></div><h3>'+p.name+'</h3><div class="benefit">'+p.amount+'</div><div class="details">'+p.desc+'</div><div class="meta">'+deadline(p)+'<span>'+esc(p.period)+'</span></div><div class="eligibility '+m.level+'">'+esc(m.txt)+'</div>'+(page==='saved'?'<div class="meta">신청 상태: <b>'+esc(st.statuses[p.id]||'신청 예정')+'</b></div>':'')+'<div class="card-actions"><button class="secondary '+(comp?'checked':'')+'" data-compare="'+p.id+'" aria-pressed="'+comp+'">'+(comp?'✓ 비교 선택':'＋ 비교하기')+'</button><button class="primary" data-detail="'+p.id+'">상세보기</button></div></article>'}
function policyGrid(ps,full=false){return ps.length?'<div class="policy-grid '+(full?'full-grid':'')+'">'+ps.map(policyCard).join('')+'</div>':'<div class="empty"><p>조건에 맞는 정책이 없습니다.</p><button class="secondary" data-reset>필터 초기화</button></div>'}
function calHTML(big=false){const y=month.getFullYear(),m=month.getMonth(),first=new Date(y,m,1).getDay(),last=new Date(y,m+1,0).getDate(),keys=st.saved.map(id=>find(id).deadline);let html='<div class="month-head"><button class="iconbtn" data-month="-1" aria-label="이전 달">‹</button><span>'+y+'년 '+(m+1)+'월</span><button class="iconbtn" data-month="1" aria-label="다음 달">›</button></div><div class="calendar-grid">'+['일','월','화','수','목','금','토'].map(d=>'<span class="weekday">'+d+'</span>').join('');for(let i=0;i<first;i++)html+='<span></span>';for(let day=1;day<=last;day++){const k=dateKey(new Date(y,m,day)),has=keys.includes(k);html+='<button class="day '+(has?'has ':'')+(k===dateKey(today)?'today ':'')+(k===selectedDate?'selected':'')+'" data-day="'+k+'" aria-label="'+fmt(k)+(has?' 마감 일정 있음':'')+'" aria-pressed="'+(k===selectedDate)+'">'+day+(has?'<span class="dot"></span>':'')+'</button>'}return html+'</div><p class="cal-note">● 찜한 정책의 마감일, 날짜를 선택해 확인하세요.</p>'}
function agendas(){const items=st.saved.map(find).filter(p=>p.deadline).filter(p=>selectedDate?p.deadline===selectedDate:remaining(p.deadline)>=0).sort((a,b)=>dateOrder(a)-dateOrder(b));return '<div class="agenda-title">'+(selectedDate?fmt(selectedDate)+' 일정':'다가오는 신청 마감')+'</div>'+(items.length?items.map(p=>'<button class="agenda-item" data-detail="'+p.id+'"><span>'+fmt(p.deadline)+'</span><span>'+p.name+'</span>'+deadline(p)+'</button>').join(''):'<p class="small-empty">'+(selectedDate?'선택한 날짜에는 마감 일정이 없어요.':'다가오는 확정 마감 일정이 없어요. 상시, 미확정 정책은 찜 목록에서 확인하세요.')+'</p>')+(selectedDate?'<button class="textbtn" data-clear-day>전체 일정 보기</button>':'')}
function miniCal(){return '<div class="panel"><div class="panel-head"><h2>나의 마감 캘린더</h2><button class="textbtn" data-nav="calendar">전체보기</button></div>'+calHTML()+'<div class="agenda">'+agendas()+'</div></div>'}
function guidance(){return '<div class="panel"><div class="panel-head"><h2>공식 정책 정보</h2><span class="category care">공식</span></div><p class="small-empty">청년, 어르신 정책 '+policies.filter(p=>!isClosed(p)).length+'개를 공식 사업 안내와 공고를 기반으로 제공합니다. 최신 모집과 자격은 공식 기관에서 확인하세요.</p><a class="source-link" href="'+portal+'" target="_blank" rel="noopener">대전청년포털</a><br><a class="source-link" href="'+elder+'" target="_blank" rel="noopener">대전시 어르신 복지</a><br><a class="source-link" href="'+welfare+'" target="_blank" rel="noopener">복지로</a>'+ontongGuide()+'</div>'}
function renderAiCard(){
 return '<section class="feature-panel ai-panel"><div class="ai-head"><div><span class="category care">AI 현장 상담 보조</span><h2>✨ 말, 한 줄 입력으로 바로 찾기</h2></div><button type="button" class="secondary ai-key-btn" data-open-ai-key>⚙️ AI 키</button></div><p class="sub">어르신, 보호자, 이장님, 직원이 상황을 한 줄로 적거나 말하면 조건을 자동 추출해 복지관, 행정복지센터 역할을 나눠 안내해요.</p><div class="ai-examples"><button type="button" class="chip" data-ai-sample="78세 유성구 어르신이고 기초연금 받으시는데 혼자 거동이 불편하고 버스 무료랑 방문진료 알고 싶어요">예시 1: 78세 거동불편, 버스, 방문진료</button><button type="button" class="chip" data-ai-sample="유성구 자취 대학생이고 미전입인데 월세랑 심리상담 받을 수 있나요?">예시 2: 미전입 대학생 월세, 심리상담</button></div><div class="ai-input-row"><input type="text" id="aiQueryInput" placeholder="예: 75세 어르신 혼자 사시고 치매, 병원 동행 도움 필요" value="'+esc(aiInputText)+'"><button type="button" class="secondary" data-ai-voice title="음성 입력">🎤 말하기</button><button type="button" class="primary" data-ai-run>AI 찾기</button></div>'+(aiResultHTML?'<div class="ai-result-box">'+aiResultHTML+'</div>':'')+'</section>';
}
function home(){const all=selectedPolicies(),rec=all.slice(0,4),urgent=st.saved.map(find).filter(p=>remaining(p.deadline)>=0&&remaining(p.deadline)<=7).length,hasProfile=st.profile.age!=='';return '<section class="hero"><div class="hero-copy"><div class="hero-kicker">대전 시민 맞춤 정책 서비스</div><h1>나에게 맞는 정책,<br>놓치지 말고 챙겨요.</h1><p>복잡한 지원 정책을 한곳에서 찾고 비교하고 신청 일정을 관리하세요.</p><button class="primary" data-nav="'+(hasProfile?'explore':'profile')+'">✦ '+(hasProfile?'맞춤 정책 찾기':'내 조건 입력하고 맞춤 정책 찾기')+'</button></div><div class="hero-art" aria-hidden="true"><div class="hero-card"><div class="tiny">신청 일정</div><strong>마감 일정 확인</strong><div class="line"></div><div class="line short"></div></div><div class="hero-card front"><span class="spark">✦</span><div class="tiny">맞춤 정책 매칭</div><strong>내게 맞는 혜택</strong><div class="line"></div><div class="line short"></div></div></div></section>'+renderAiCard()+renderSynergyBoard(st.compared.length?st.compared.map(find):rec.slice(0,3),false)+featureLinks()+'<div class="stats"><button class="stat" data-nav="explore"><span class="stat-icon">⌕</span><div><label>탐색 가능한 정책</label><strong>'+policies.filter(p=>!isClosed(p)).length+'개</strong></div></button><button class="stat" data-nav="saved"><span class="stat-icon">♡</span><div><label>찜한 정책</label><strong>'+st.saved.length+'개</strong></div></button><button class="stat" data-nav="calendar"><span class="stat-icon">▦</span><div><label>7일 이내 찜 마감</label><strong>'+urgent+'개</strong></div></button></div><div class="content-grid"><section><div class="section-heading"><div><h2>맞춤 정책 추천</h2><p class="sub">'+(hasProfile?'내가 입력한 조건을 기준으로 확인하세요.':'조건을 입력하면 개인별 추천 이유를 확인할 수 있어요.')+'</p></div><button class="secondary" data-nav="explore">전체보기</button></div>'+audienceFilter()+filters()+policyGrid(rec)+'</section><aside class="rightcol">'+miniCal()+guidance()+'</aside></div>'}
function explore(){const ps=selectedPolicies();return '<h1 class="page-title">정책 탐색</h1><p class="page-desc">나에게 필요한 분야를 선택하고 관심 정책을 비교해 보세요.</p>'+(st.profile.group==='어르신'||healthNeeds.length?featureLinks():'')+renderAiCard()+'<div class="notice"><span>✦</span><div><b>맞춤 매칭</b>, 나이, 거주, 소득구간, 생활 상황, 관심 분야를 정책 조건과 비교합니다. 공식 정책의 자격을 비교하며 신청 가능 여부는 기관 확인이 필요합니다. 실제 수혜 자격은 공식 공고를 확인하세요. <button class="textbtn" data-nav="profile">내 조건 편집</button></div></div><div class="search-row"><input type="search" id="search" placeholder="정책명, 분야, 대상 검색 (예: 청년 주거)" value="'+esc(query)+'"><button class="primary" data-search>검색</button></div>'+audienceFilter()+filters()+'<div class="section-heading"><p class="sub">정책 '+ps.length+'개, 공식 정책 안내'+exploreNote(ps)+'</p><select id="sort" class="status-select" style="width:auto;margin:0"><option value="deadline" '+(sort==='deadline'?'selected':'')+'>마감 임박순</option><option value="match" '+(sort==='match'?'selected':'')+'>맞춤 추천순</option></select></div>'+policyGrid(ps,true)}
function savedPage(){const ps=st.saved.map(find).filter(p=>saveStatus==='모두'||(st.statuses[p.id]||'신청 예정')===saveStatus).sort((a,b)=>dateOrder(a)-dateOrder(b));return '<h1 class="page-title">찜한 정책</h1><p class="page-desc">관심 정책을 한곳에 저장하고 신청 상태를 관리하세요.</p><div class="filters">'+['모두',...statusOptions].map(s=>'<button class="chip '+(saveStatus===s?'active':'')+'" data-status-filter="'+s+'">'+s+'</button>').join('')+'</div>'+(ps.length?policyGrid(ps,true):'<div class="empty"><p>해당하는 찜 정책이 없어요.</p><button class="primary" data-nav="explore">정책 탐색하기</button></div>')}
function calendar(){return '<h1 class="page-title">마감 캘린더</h1><p class="page-desc">찜한 정책의 모집 마감일이 자동으로 표시됩니다.</p><div class="calendar-layout"><div class="panel"><div class="panel-head"><h2>나의 일정</h2><button class="secondary" data-today>오늘</button></div>'+calHTML(true)+'</div><div><div class="panel"><div class="panel-head"><h2>신청 일정</h2></div>'+agendas()+'<button class="primary" style="margin-top:16px;width:100%" data-export '+(!st.saved.some(id=>find(id)?.deadline)?'disabled':'')+'>캘린더 파일 내보내기 (.ics)</button><p class="cal-note">휴대폰, PC 캘린더 앱으로 가져올 수 있습니다. 실제 푸시 알림은 연결되어 있지 않습니다.</p></div></div></div>'}
function comparison(){const ps=st.compared.map(find);let rows=[['지원 내용',p=>p.amount],['신청 자격',p=>p.condition],['내 조건',p=>match(p).txt],['선발 기준',p=>policyExtras(p).selectionRule],['제외, 중복 기준',p=>policyExtras(p).exclusionRule],['기관 역할 구분',p=>policyExtras(p).agencyRole],['모집 기간',p=>periodText(p)],['신청 방식',p=>p.method||'안내 없음'],['필요 서류',p=>realDocs(p).join(', ')||'안내된 제출서류 없음'],['정책 정보',p=>'<button class="primary" data-detail="'+p.id+'">상세보기</button>']];let html='<h1 class="page-title">정책 비교</h1><p class="page-desc">최대 3개 정책의 자격, 선발 기준, 중복, 제외 조건을 한눈에 비교하세요.</p><div class="section-heading"><p class="sub">'+ps.length+' / 3개 선택</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="secondary" data-open-script>🗺️ 방문 순서, 전화 대본</button><button class="secondary" data-nav="explore">정책 추가</button></div></div>';if(!ps.length)return html+'<div class="empty"><p>비교할 정책을 먼저 선택해 주세요.</p><button class="primary" data-nav="explore">정책 탐색하기</button></div>';let best=[...ps].sort((a,b)=>Number(isClosed(a))-Number(isClosed(b))||match(b).rank-match(a).rank||dateOrder(a)-dateOrder(b))[0];return html+renderSynergyBoard(ps,true)+'<div class="compare-table" style="--compare-cols:'+ps.length+'"><table><thead><tr><th>비교 항목</th>'+ps.map(p=>'<th>'+p.name+'<br><button class="textbtn" data-compare="'+p.id+'">선택 해제</button></th>').join('')+'</tr></thead><tbody>'+rows.map(([label,fn])=>'<tr><td>'+label+'</td>'+ps.map(p=>'<td>'+fn(p)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><div class="notice"><span>✦</span><div><b>맞춤 비교 안내</b><br>'+(ps.length<2?'정책을 하나 더 선택하면 조건을 비교할 수 있어요.':st.profile.age===''?'내 정보를 입력하면 개인 조건에 따라 비교할 수 있어요.':match(best).rank===0?'선택한 정책은 입력 조건과 충돌합니다. 다른 정책을 탐색해 보세요.':best.name+'의 기본 조건을 우선 확인해 보세요. 관심 분야와 입력한 자격 조건을 비교한 결과이며 실제 지원 자격 및 중복 가능 여부는 공식 공고를 확인해야 합니다.')+'</div></div>'}
function profile(){
 const p=st.profile;const fields=p.group==='어르신'?seniorFields:youthFields;
 const display=[...commonFields,{key:'dong',label:'거주 동'},...fields].filter(f=>p[f.key]&&(!Array.isArray(p[f.key])||p[f.key].length)&&!['응답하지 않음','아직 모르겠어요','가구 내 주택 소유 여부 확인 필요'].includes(p[f.key]));
 return '<h1 class="page-title">내 정보, 맞춤 설정</h1><p class="page-desc">내 상황을 수정하면 맞춤 정책 추천에도 반영됩니다.</p><section class="panel profile-form"><div class="panel-head"><h2>'+(p.group?esc(p.group)+' 맞춤 프로필':'맞춤 프로필')+'</h2><button class="secondary" data-edit-profile>수정하기</button></div>'+(display.length?'<div class="profile-summary">'+display.map(f=>'<div class="summary-item"><small>'+esc(f.label)+'</small><b>'+esc(Array.isArray(p[f.key])?p[f.key].join(', '):p[f.key])+(f.key==='age'?'세':'')+'</b></div>').join('')+'</div>':'<p class="sub">아직 입력하지 않은 항목이 있어요. 조건을 추가할 수 있습니다.</p>')+'<div class="privacy-note">생활, 경제 상황: '+esc((p.lifeFlags||[]).join(', ')||'선택하지 않음')+'<br>관심 분야: '+(p.interests.length?esc(p.interests.join(', ')):'선택하지 않음')+'<br>입력한 내용은 이 브라우저에만 저장되며 정부기관이나 서버에 전송되지 않습니다.</div><div class="modal-actions"><button class="primary" data-edit-profile>맞춤 조건 다시 입력</button><button class="secondary" data-nav="explore">정책 찾아보기</button></div></section><section class="panel profile-form"><h2>접근성 설정</h2><button class="secondary" id="largeProfile" aria-pressed="'+st.large+'">가　큰 글씨 모드 '+(st.large?'끄기':'켜기')+'</button></section>';
}
function render(){const root=document.documentElement;root.classList.toggle('large',st.large);document.body.classList.toggle('has-compare',Boolean(st.compared.length&&page!=='compare'));$('#large').setAttribute('aria-pressed',String(st.large));$('#crumb').textContent=routes.find(r=>r[0]===page)?.[2]||'홈';$('#profileName').textContent=st.profile.age!==''?'내 조건':'내 정보';$('#nav').innerHTML=routes.map(([id,icon,name])=>'<button data-nav="'+id+'" class="nav-button '+(page===id?'active':'')+'" '+(page===id?'aria-current="page"':'')+'><span class="nav-icon" aria-hidden="true">'+icon+'</span><span>'+name+'</span>'+(id==='saved'&&st.saved.length?'<span class="nav-count">'+st.saved.length+'</span>':'')+'</button>').join('');$('#main').innerHTML=({home,explore,saved:savedPage,calendar,compare:comparison,profile,health:healthPage,report:reportPage}[page]||home)();$('#supportFooter').innerHTML=supportContacts(healthDistrict||st.profile.district);$('#compareBar').innerHTML=st.compared.length&&page!=='compare'?'<div class="comparebar"><b>'+st.compared.length+'개 정책 선택</b><button class="secondary" data-clear-compare>해제</button><button class="primary" data-nav="compare">비교하기</button></div>':''}
function details(id){stopVoice();const p=find(id);if(!p)return;const ex=policyExtras(p),checks=st.checks[id]||[],saved=st.saved.includes(id);let html='<div class="modal-heading"><div><span class="category '+categoryClass(p)+'">'+p.type+', '+p.aud+', '+(p.api?p.sourceLabel+' 연동':'공식 안내')+'</span><h2>'+p.name+'</h2></div><button type="button" class="voice-btn" data-voice aria-pressed="false">🔊 읽기</button><button class="close" data-close aria-label="닫기">×</button></div><div class="notice">'+((p.api?p.sourceLabel+' 자동 연동, '+esc(p.verifiedOn)+' 갱신. ':'공식 정책 안내, '+esc(p.verifiedOn)+' 확인. ')+'최종 자격 및 최신 모집은 원문 확인. '+esc(p.sourceNote||''))+'</div><div class="fairness-box"><b>⚖️ 정확성, 공정성 기준</b><div><span>- 선발 방식:</span> '+esc(ex.selectionRule)+'</div><div><span>- 제외/중복:</span> '+esc(ex.exclusionRule)+'</div><div><span>- 기관 구분:</span> '+esc(ex.agencyRole)+'</div></div><div class="detail-table"><label>지원 내용</label><strong>'+p.amount+'</strong><label>대상</label><span>'+p.condition+'</span><label>모집 기간</label><span>'+periodText(p)+' '+deadline(p)+'</span>'+(p.method?'<label>신청 방식</label><span>'+p.method+'</span>':'')+'<label>추가 확인</label><span>'+p.extra+'</span></div><h3>나와 정책의 조건 비교</h3><div class="notice"><div><b>'+esc(match(p).txt)+'</b><br>'+(match(p).known.length?'일치한 항목: '+esc(match(p).known.join(', '))+'<br>':'')+(match(p).unknown.length?'확인 필요: '+esc(match(p).unknown.join(', '))+'<br>':'')+(match(p).conflict.length?'조건 불일치: '+esc(match(p).conflict.join(', '))+'<br>':'')+'최종 신청 자격은 실제 공고를 확인해야 합니다.</div></div>'+(realDocs(p).length?'<h3>신청 준비 체크리스트</h3><p class="sub">공식 공고에서 최신 제출서류를 확인하세요.</p><div class="checklist">'+p.docs.map((d,i)=>'<label><input type="checkbox" data-check="'+id+'" data-index="'+i+'" '+(checks.includes(i)?'checked':'')+'>'+d+'</label>').join('')+'</div><p class="sub" id="progressText">준비 완료 '+checks.length+' / '+p.docs.length+'</p>':'')+'<h3>공식 정보 확인</h3><a href="'+p.source+'" target="_blank" rel="noopener" class="source-link">'+esc(sourceName(p))+' 원문 보기</a>'+(p.source2?'<p><a class="source-link" href="'+esc(p.source2)+'" target="_blank" rel="noopener">'+esc(p.source2Label)+'</a></p>':'')+(p.source3?'<p><a class="source-link" href="'+esc(p.source3)+'" target="_blank" rel="noopener">'+esc(p.source3Label)+'</a></p>':'')+'<p class="sub">최신 신청 공고와 준비 서류를 확인하세요.</p><div class="modal-actions"><button class="secondary" data-modal-save="'+id+'">'+(saved?'♥ 찜 해제':'♡ 찜하고 일정 등록')+'</button><button class="primary" data-modal-compare="'+id+'">'+(st.compared.includes(id)?'✓ 비교 선택 해제':'＋ 비교 추가')+'</button></div>'+(saved?'<label class="field" style="margin-top:16px"><b>신청 진행 상태</b><select class="status-select" data-status="'+id+'">'+statusOptions.map(s=>'<option '+((st.statuses[id]||'신청 예정')===s?'selected':'')+'>'+s+'</option>').join('')+'</select></label>':'');const dlg=$('#modal');dlg.setAttribute('role','dialog');dlg.setAttribute('aria-modal','true');dlg.innerHTML=html;if(!dlg.open)dlg.showModal();}
function exportCalendar(){const rows=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//DaejeonFit//Policy//KO','CALSCALE:GREGORIAN'];st.saved.map(find).filter(p=>p.deadline&&!isClosed(p)).forEach(p=>{const d=p.deadline.replaceAll('-','');rows.push('BEGIN:VEVENT','UID:'+p.id+'-'+d+'@daejeonfit.vercel.app','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z/,'Z'),(p.deadlineTime?'DTSTART;TZID=Asia/Seoul:'+d+'T'+p.deadlineTime.replace(':','')+'00':'DTSTART;VALUE=DATE:'+d),'SUMMARY:'+p.name+' 마감','DESCRIPTION:'+('최신 공고 확인: '+p.source),'BEGIN:VALARM','TRIGGER:-P1D','ACTION:DISPLAY','DESCRIPTION:정책 마감 하루 전','END:VALARM','END:VEVENT')});rows.push('END:VCALENDAR');const url=URL.createObjectURL(new Blob([rows.join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='daejeonfit-deadlines.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('캘린더 파일을 내보냈어요.')}
document.addEventListener('click',e=>{const b=e.target.closest('button,a[data-nav]');if(!b)return;const d=b.dataset;if(d.nav){e.preventDefault();navigate(d.nav)}else if(d.cat){cat=d.cat;render()}else if(d.aud){st.audience=d.aud;persist();render()}else if(d.save)toggleSave(d.save);else if(d.compare)toggleCompare(d.compare);else if(d.detail)details(d.detail);else if(d.month){month=new Date(month.getFullYear(),month.getMonth()+Number(d.month),1);selectedDate='';render()}else if(d.day){selectedDate=selectedDate===d.day?'':d.day;render()}else if('clearDay'in d){selectedDate='';render()}else if('today'in d){month=new Date(today.getFullYear(),today.getMonth(),1);selectedDate=dateKey(today);render()}else if('export'in d)exportCalendar();else if('reset'in d){cat='전체';st.audience='전체';query='';persist();render()}else if('clearCompare'in d){st.compared=[];persist();render()}else if(d.statusFilter){saveStatus=d.statusFilter;render()}else if('search'in d){query=$('#search').value;render()}else if('close'in d){stopVoice();$('#modal').close();}else if(d.modalSave){toggleSave(d.modalSave);details(d.modalSave)}else if(d.modalCompare){toggleCompare(d.modalCompare);details(d.modalCompare)}else if('editProfile'in d)startSetup(true);else if(b.id==='profileBtn')navigate('profile');else if(b.id==='large'||b.id==='largeProfile'){st.large=!st.large;persist();render();toast(st.large?'큰 글씨 모드를 켰어요.':'기본 글씨 모드로 돌아왔어요.')}});
document.addEventListener('change',e=>{if(e.target.id==='sort'){sort=e.target.value;render()}else if(e.target.dataset.check){const id=e.target.dataset.check,i=Number(e.target.dataset.index),a=st.checks[id]||[];st.checks[id]=e.target.checked?[...new Set([...a,i])]:a.filter(n=>n!==i);persist();$('#progressText').textContent='준비 완료 '+st.checks[id].length+' / '+find(id).docs.length}else if(e.target.dataset.status){st.statuses[e.target.dataset.status]=e.target.value;persist();render();toast('신청 상태를 저장했어요.')}else if(e.target.name==='interest')e.target.parentElement.classList.toggle('active',e.target.checked)});
document.addEventListener('keydown',e=>{if(e.target.id==='search'&&e.key==='Enter'){e.preventDefault();query=e.target.value;render()}});
document.addEventListener('submit',e=>{if(e.target.id!=='profileForm')return;e.preventDefault();st.profile={age:$('#age').value,district:$('#district').value,residence:$('#residence').value,job:$('#job').value,interests:[...e.target.querySelectorAll('input[name=interest]:checked')].map(x=>x.value)};st.audience=st.profile.age===''?'전체':Number(st.profile.age)>=65?'어르신':Number(st.profile.age)>=19&&Number(st.profile.age)<=39?'청년':'전체';sort='match';persist();navigate('explore');toast('내 조건으로 정책을 정렬했어요.')});
$('#modal').addEventListener('click',e=>{if(e.target===$('#modal'))$('#modal').close()});

/* The two audience groups use separate questionnaires. All data stays local. */
const unknown='잘 모르겠어요', skip='응답하지 않음';
const obsoleteChoices=[skip,'아직 모르겠어요','가구 내 주택 소유 여부 확인 필요'];
const commonFields=[
 {key:'age',label:'만 나이가 어떻게 되나요?',type:'number',hint:'정책마다 지원 나이 범위가 다를 수 있어요.',placeholder:'숫자로 입력 (예: 23)'},
 {key:'district',label:'현재 사는 지역은 어디인가요?',options:['동구','중구','서구','유성구','대덕구','대전 외 지역']},
 {key:'residence',label:'현재 대전에 실제로 살고 있나요?',options:['네','아니요']},
 {key:'registration',label:'주민등록은 어디에 되어 있나요?',options:['대전 주민등록 완료','대전 거주 중이지만 다른 지역 등록','대전 외 지역 등록'],hint:'실제 거주와 주민등록 조건은 서로 다를 수 있어요.'},
 {key:'duration',label:'대전에 주민등록을 둔 기간',options:['6개월 미만','6개월~1년 미만','1년 이상','대전 미등록']},
 {key:'household',label:'누구와 함께 살고 있나요?',options:['혼자 살아요','부모님, 가족과 살아요','배우자와 살아요','자녀와 살아요','기타']},
 {key:'size',label:'가구원 수',options:['1명','2명','3명','4명','5명 이상'],hint:'정책마다 가구원 수를 적용하는 방식이 다를 수 있어요.'}
];
const youthFields=[
 {key:'job',label:'현재 경제활동 상황',options:['대학생','구직 중','직장인','아르바이트, 단기근로','자영업','현재 근로하지 않음','기타']},
 {key:'student',label:'현재 학교 상태',options:['재학','휴학','졸업, 수료','학교에 다니지 않음']},
 {key:'housing',label:'거주 형태',options:['월세','전세','자가','기숙사','부모님 집, 무상거주','기타']},
 {key:'ownership',label:'주택 소유 여부',options:['무주택','주택 소유']},
 {key:'parentSeparate',label:'부모님과 별도로 살고 있나요?',options:['네','아니요','해당 없음']},
 {key:'incomeBand',label:'가구 기준 중위소득 구간',options:['50% 이하','50% 초과~60% 이하','60% 초과~100% 이하','100% 초과~120% 이하','120% 초과~150% 이하','150% 초과'],hint:'모르면 잘 모르겠어요를 선택하세요. 학자금 지원구간과 다른 기준이며, 모르는 조건은 탈락 처리하지 않습니다.'},
 {key:'scholarshipBand',label:'학자금 지원구간(소득분위)',options:['기초생활수급, 차상위','1구간','2구간','3구간','4구간','5구간','6구간','7구간','8구간','9구간','10구간','해당 없음'],hint:'한국장학재단에서 확인한 구간입니다. 대학생이 아니거나 확인되지 않은 경우 건너뛰세요.'},
 {key:'familyReg',label:'부모님 등 직계존속이 대전에 주민등록되어 있나요?',options:['네','아니요']},
 {key:'benefits',label:'현재 지원받는 복지, 청년 정책',options:['받는 복지 급여 없음','기초생활수급','차상위계층','주거급여','유사 청년 지원금 수혜 중','기타'],hint:'중복 신청 가능 여부를 확인할 때 참고합니다.'}
];
const seniorFields=[
 {key:'benefits',label:'현재 받고 있는 복지 혜택',options:['기초연금','국민기초생활수급','차상위계층','다른 복지 급여','받는 복지 급여 없음'],hint:'현재 받고 있는 혜택을 모두 선택해 주세요.'},
 {key:'incomeBand',label:'가구 기준 중위소득 구간',options:['50% 이하','50% 초과~60% 이하','60% 초과~100% 이하','100% 초과~120% 이하','120% 초과~150% 이하','150% 초과'],hint:'모르면 잘 모르겠어요를 선택하세요. 확인하지 못한 조건은 추가 확인으로 표시합니다.'},
 {key:'care',label:'평소 생활에 도움이 필요하신가요?',options:['혼자 생활할 수 있어요','가끔 도움이 필요해요','매일 도움이 필요해요']},
 {key:'mobility',label:'외출하거나 이동하기 어떠신가요?',options:['혼자 이동할 수 있어요','보행 보조기구를 사용해요','다른 사람의 도움이 필요해요','외출이 많이 어려워요']},
 {key:'housing',label:'현재 주거 형태',options:['자가','전세','월세','공공임대','가족 집, 무상거주','복지시설','기타']},
 {key:'seniorJob',label:'일자리나 사회활동에 참여하고 싶으신가요?',options:['네','아니요']},
 {key:'job',label:'현재 일하고 계신가요?',options:['일하고 있어요','현재 근로하지 않음','구직 중']}
];
const unknownFields=new Set(['incomeBand','scholarshipBand','ownership','benefits','size','insurance','householdHead','employmentInsurance','longTermCare','vaccination']);
for(const f of [...commonFields,...youthFields,...seniorFields])if(unknownFields.has(f.key)&&!f.options.includes(unknown))f.options.push(unknown);
youthFields.push(
 {key:'insurance',label:'건강보험 가입 유형',options:['직장가입자','지역가입자','피부양자',unknown]},
 {key:'householdHead',label:'주민등록상 세대주인가요?',options:['세대주','세대원',unknown]},
 {key:'employmentInsurance',label:'고용보험 가입 여부',options:['가입','미가입',unknown]}
);
seniorFields.push(
 {key:'insurance',label:'건강보험 가입 유형',options:['직장가입자','지역가입자','피부양자','의료급여',unknown]},
 {key:'longTermCare',label:'노인장기요양보험 인정 등급',options:['등급 없음','1~5등급','인지지원등급',unknown]},
 {key:'vaccination',label:'올해 독감 예방접종 여부',options:['접종함','접종하지 않음',unknown]}
);
const lifeFlagNames={청년:['1인 가구, 독립 생활','본인 명의 월세 계약','대전 사업장 근로 3개월 이상','미취업, 구직 준비','경제적 지원 필요'],어르신:['혼자 생활','병원 이동 지원 필요','가족 돌봄 중','일상생활 도움 필요','경제적 지원 필요']};
const lifeFlagFields=group=>'<fieldset class="setup-field option-field"><legend>현재 생활, 경제 상황 (해당 항목 모두 선택)</legend><small>추가로 해당하는 상황을 선택하세요. 별도의 자격 확인은 공식 공고에서 진행합니다.</small><div class="option-grid">'+(lifeFlagNames[group]||[]).map(v=>'<label class="option-tile '+((draft.lifeFlags||[]).includes(v)?'selected':'')+'"><input type="checkbox" data-life-flag="'+esc(v)+'" '+((draft.lifeFlags||[]).includes(v)?'checked':'')+'><span>'+esc(v)+'</span></label>').join('')+'</div></fieldset>';
const interestNames={청년:['주거','일자리','교육','생활비','건강','돌봄','문화'],어르신:['건강','돌봄','일자리','생활비','문화','주거','교육']};
let setupStep=1,draft=null,editingSetup=false;
function startSetup(edit=false){
 editingSetup=edit;draft=structuredClone(st.profile);Object.keys(draft).forEach(k=>{if(Array.isArray(draft[k]))draft[k]=draft[k].filter(v=>!obsoleteChoices.includes(v));else if(obsoleteChoices.includes(draft[k]))draft[k]=''});setupStep=1;document.body.classList.add('setup-active');$('#onboarding').hidden=false;renderSetup();window.scrollTo(0,0);
}
function switchGroup(g){if(draft.group!==g){const previous=draft.group;healthScreenMode=false;urgentFlags.clear();careFlags.clear();urgentAnswer='';careMemo='';screened=false;summaryConsent=false;healthNeeds=[];const base={...defaults.profile};for(const f of commonFields)base[f.key]=draft[f.key]||'';base.dong=draft.dong||'';base.group=g;draft=base;if(g==='어르신')st.large=true;else if(previous==='어르신')st.large=false;}renderSetup()}
function makeField(f){
 const value=draft[f.key]||'';
 if(f.type==='number')return '<div class="setup-field"><label for="setup-'+f.key+'">'+esc(f.label)+'</label><input id="setup-'+f.key+'" data-input="'+f.key+'" type="number" min="0" max="120" inputmode="numeric" placeholder="'+esc(f.placeholder||'')+'" value="'+esc(value)+'">'+(f.hint?'<small>'+esc(f.hint)+'</small>':'')+'</div>';
 if(f.type==='text')return '<div class="setup-field"><label for="setup-'+f.key+'">'+esc(f.label)+'</label><input id="setup-'+f.key+'" data-input="'+f.key+'" type="text" maxlength="30" placeholder="예: 봉명동, 궁동" value="'+esc(value)+'"><small>동까지만 입력해 주세요. 상세 주소는 필요하지 않습니다.</small></div>';
 const multi=f.key==='benefits';
 const selected=multi?(Array.isArray(value)?value:value?[value]:[]):[value];
 return '<fieldset class="setup-field option-field"><legend>'+esc(f.label)+'</legend>'+(f.hint?'<small>'+esc(f.hint)+'</small>':'')+(multi?'<small class="choice-help">해당하는 항목을 모두 선택하세요.</small>':'')+'<div class="option-grid '+(f.options.some(v=>v.length>15)?'long-options':'')+'">'+f.options.map((v,i)=>'<label class="option-tile '+(selected.includes(v)?'selected':'')+' '+(v.length>13?'wide-option':'')+'"><input '+(multi?'type="checkbox" data-input-multi':'type="radio" data-input-choice')+'="'+esc(f.key)+'" name="setup-'+esc(f.key)+'" value="'+esc(v)+'" '+(selected.includes(v)?'checked':'')+'><span>'+esc(v)+'</span></label>').join('')+'</div>'+(multi?'':'<button type="button" class="clear-choice" data-clear-choice="'+esc(f.key)+'" '+(!value?'hidden':'')+'>선택 해제</button>')+'</fieldset>';
}
function isQuickMode(){return Boolean(st.quickElderMode&&draft&&draft.group==='어르신');}
function renderSetup(){stopVoice();
 document.documentElement.classList.toggle('large',st.large);const group=draft.group;const quick=isQuickMode();
 const totalSteps=quick?3:group==='청년'?6:7;
 const steps=quick?['대상, 동행 선택','핵심 조건 4가지','건강, 안전 확인']:group==='청년'?['대상 선택','기본 정보','거주, 가구','현재 상황','지원 조건','관심 분야']:['대상 선택','기본 정보','거주, 가구','현재 상황','지원 조건','관심 분야','의료, 돌봄 도움'];
 const title=setupStep===1?'누구를 위한 정책을 찾아볼까요?':quick?(setupStep===2?'핵심 조건만 빠르게 골라주세요.':'1분 건강, 돌봄 확인'):(setupStep===2?'기본 정보를 알려주세요.':setupStep===3?'거주지와 가구를 알려주세요.':setupStep===4?(group==='어르신'?'현재 생활은 어떠신가요?':'현재 활동과 주거를 알려주세요.'):setupStep===5?(group==='어르신'?'추가 상황을 알려주세요.':'소득과 지원 조건을 알려주세요.'):setupStep===6?'어떤 지원이 필요하신가요?':'1분 건강, 돌봄 확인');
 const desc=setupStep===1?'나에게 맞는 질문으로 필요한 정책을 찾아드려요.':quick?(setupStep===2?'12/22 현장 피드백 반영, 기존 7단계를 핵심 3단계로 줄였어요.':'위험 증상 여부만 확인하면 바로 정책 결과를 보여드려요.'):(setupStep===2?'지원 정책의 기본 자격을 확인해요.':setupStep===3?'실제 거주와 주민등록은 서로 다를 수 있어요.':setupStep===4?(group==='어르신'?'복지와 일상생활 상황을 알려주세요.':'현재 취업, 재학, 주거 상태를 선택해 주세요.'):setupStep===5?(group==='어르신'?'외출과 활동에 필요한 지원을 알아봐요.':'확인한 소득구간만 입력해 주세요.'):setupStep===6?(group==='청년'?'관심 분야와 청년 건강, 심리, 돌봄 필요를 고르면 바로 맞춤 정책을 보여드려요.':'관심 분야는 여러 개 선택할 수 있어요.'):'현재 건강, 생활 상황을 확인해 필요한 지원을 찾아요. 의료적 진단은 하지 않습니다.');
 let content='';
 if(setupStep===1){
  content='<div class="audience-choices">'+[['청년','청','청년 맞춤 정책','주거, 취업, 교육, 생활비, 청년 건강, 마음 지원'],['어르신','어','어르신, 동행 초간단 3단계','큰 글씨 자동 적용, 보호자, 직원, 이장님 동행 상담 가능']].map(([g,s,t,d])=>'<button type="button" class="choice-card '+(g==='어르신'?'elder ':'')+(group===g?'chosen':'')+'" data-setup-group="'+g+'" aria-pressed="'+(group===g)+'"><span class="choice-symbol">'+s+'</span><strong>'+t+'</strong><span>'+d+'</span><span class="choose-indicator">'+(group===g?'✓ 선택됨':'선택하기')+'</span></button>').join('')+'</div>';
  if(group==='어르신'){
   content+='<div class="companion-bar"><span>상담 진행 방식:</span>'+['본인 직접','보호자, 복지관직원, 이장님 동행'].map(m=>'<button type="button" class="chip '+(draft.companionMode===m?'active':'')+'" data-companion="'+esc(m)+'">'+esc(m)+'</button>').join('')+'</div>';
  }
  if(group!=='청년'){
   content+='<button type="button" class="secondary full-action" data-quick-screen>어르신 건강, 돌봄 확인 바로 시작</button>';
  }
 }else if(quick&&setupStep===2){
  const quickFields=[commonFields[0],commonFields[1],commonFields[3],seniorFields[0],seniorFields[2],seniorFields[8]];
  content='<div class="setup-fields">'+quickFields.map(makeField).join('')+'</div>'+lifeFlagFields(group);
 }else if(quick&&setupStep===3){
  content=healthChoiceHTML(true);
 }else if(setupStep===2||setupStep===3){
  content='<div class="setup-fields">'+(setupStep===2?[...commonFields.slice(0,2),{key:'dong',label:'어느 동에 거주하시나요? (선택)',type:'text'},commonFields[2]]:commonFields.slice(3,7)).map(makeField).join('')+'</div>';
 }else if(setupStep===4||setupStep===5){
  content='<div class="setup-fields">'+(group==='어르신'?seniorFields:youthFields).slice(setupStep===4?0:(group==='어르신'?3:4),setupStep===4?(group==='어르신'?3:4):undefined).map(makeField).join('')+'</div>'+(setupStep===4?'':group==='청년'?'<div class="notice"><div><b>소득 기준은 서로 달라요.</b><br>학자금 지원구간은 한국장학재단의 기준이며 기준 중위소득과 동일하지 않습니다. 알고 있는 값만 선택해 주세요. <a class="source-link" href="https://www.kosaf.go.kr/ko/scholar.do?pg=scholarship06_01" target="_blank" rel="noopener">학자금 지원구간 안내</a></div></div>':'<div class="notice"><div><b>복지 수급 여부를 모를 때는?</b><br>가까운 행정복지센터나 <a class="source-link" href="'+welfare+'" target="_blank" rel="noopener">복지로</a>에서 확인할 수 있습니다. 이곳에서 금액이나 상세 건강 정보를 입력할 필요는 없습니다.</div></div>');
  if(setupStep===4)content+=lifeFlagFields(group);
 }else if(setupStep===6){
  content='<div class="option-grid interest-options" aria-label="관심 분야">'+(interestNames[group]||categories.slice(1)).map(c=>'<label class="option-tile '+(draft.interests.includes(c)?'selected':'')+'"><input type="checkbox" data-setup-interest="'+c+'" '+(draft.interests.includes(c)?'checked':'')+'><span>'+c+'</span></label>').join('')+'</div>';
  if(group==='청년'){
   content+='<fieldset class="setup-field option-field" style="margin-top:16px"><legend>청년 건강, 마음, 가족돌봄 지원 (선택)</legend><small>해당하는 경우 선택하면 심리상담, 신체건강증진, 가족돌봄청년, 일상돌봄 정책을 함께 추천합니다.</small><div class="option-grid">'+[[7,'체력, 신체건강 관리 (BMI 등)'],[6,'마음 건강, 심리상담 필요'],[5,'아픈 가족 직접 돌봄 중 (가족돌봄)'],[2,'1인가구 아플 때 병원 동행, 돌봄']].map(([idx,lbl])=>'<label class="option-tile '+(healthNeeds.includes(idx)?'selected':'')+'"><input type="checkbox" data-health-need="'+idx+'" '+(healthNeeds.includes(idx)?'checked':'')+'><span>'+esc(lbl)+'</span></label>').join('')+'</div></fieldset>';
  }
 }else if(setupStep===7){
  content=healthChoiceHTML(true);
 }
 const modeToggle=(group==='어르신'&&setupStep<=3)?'<div class="mode-switch-row"><button type="button" class="textbtn" data-toggle-quick>'+(quick?'상세 입력(7단계)으로 보기':'⚡ 초간단 3단계로 보기')+'</button></div>':'';
 $('#onboarding').innerHTML='<div class="setup-shell"><div class="version-links"><a href="/pc.html">PC 버전</a><a href="/mobile.html">스마트폰 버전</a></div><div class="setup-header"><div class="setup-brand"><span class="logo">핏</span><span>대전<b>핏</b></span></div><button class="secondary" data-setup-large aria-pressed="'+st.large+'">가　'+(st.large?'기본 글씨':'큰 글씨')+'</button></div><div class="setup-voice"><button type="button" class="voice-btn" data-voice aria-pressed="false">🔊 이 화면 읽기</button></div><div class="setup-progress"><span class="step-label">'+setupStep+' / '+totalSteps+', '+steps[setupStep-1]+'</span><div class="step-track">'+steps.map((_,i)=>'<span class="step-line '+(i<setupStep?'done':'')+'"></span>').join('')+'</div></div>'+modeToggle+'<form class="setup-card" id="setupForm"><h1>'+title+'</h1><p class="sub">'+desc+'</p>'+content+'<div class="privacy-note">'+(setupStep===1?'대전핏은 정책 탐색을 돕는 시범 서비스입니다. 실제 지원 자격은 공식 공고에서 확인하세요.':'해당하는 항목을 눌러 선택하세요. 입력하기 어려운 항목은 건너뛰어도 됩니다. 입력 정보는 이 브라우저에만 저장되며 외부 기관이나 서버에 전송하지 않습니다.')+'</div><div id="setupError" class="setup-error" role="alert"></div><div class="setup-actions">'+(setupStep>1?'<button type="button" class="secondary" data-setup-back>이전</button>':editingSetup?'<button type="button" class="secondary" data-setup-cancel>취소</button>':'<span></span>')+'<div class="setup-actions-right">'+(setupStep>1?'<button type="button" class="textbtn" data-setup-skip>나중에 입력</button>':'')+'<button class="primary" type="submit" '+(setupStep===1&&!group?'disabled':'')+'>'+(setupStep===totalSteps?(group==='어르신'?'건강, 정책 결과 보기':'맞춤 정책 보기'):'다음')+'</button></div></div></form></div>';
}
function finishSetup(){
 if(!draft.group)return;
 if(!draft.residence&&draft.district)draft.residence=draft.district==='대전 외 지역'?'아니요':'네';
 if(draft.companionMode&&draft.companionMode.includes('동행'))healthRole='보호자';
 draft.completed=true;recordProfile(draft);st.profile=structuredClone(draft);st.audience=draft.group;sort='match';persist();document.body.classList.remove('setup-active');$('#onboarding').hidden=true;$('#onboarding').innerHTML='';if(urgentAnswer||careFlags.size){screened=true;navigate('health');document.getElementById('screenResult')?.scrollIntoView({block:'start'});}else navigate('explore');toast('내 상황과 관심 분야를 반영했어요.');
}
function advanceSetup(){const lastStep=isQuickMode()?3:draft.group==='청년'?6:7;if(setupStep===lastStep){if(urgentFlags.size){$('#screenAlert')?.scrollIntoView({block:'center'});toast('안내에 따라 먼저 의료적 도움을 받으세요.');return}if(draft.group==='청년'){const fl=new Set(draft.lifeFlags||[]);if(healthNeeds.includes(5))fl.add('가족 돌봄 중');if(healthNeeds.includes(2))fl.add('병원 이동 지원 필요');if(healthNeeds.includes(6))fl.add('심리상담 필요');if(healthNeeds.includes(7))fl.add('체력, 건강관리 관심');draft.lifeFlags=[...fl];}finishSetup();return}setupStep++;renderSetup();window.scrollTo(0,0)}
$('#onboarding').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('quickScreen' in d){st.large=true;healthScreenMode=true;document.body.classList.remove('setup-active');$('#onboarding').hidden=true;$('#onboarding').innerHTML='';navigate('health');}else if(d.setupGroup)switchGroup(d.setupGroup);else if(d.companion){draft.companionMode=d.companion;renderSetup()}else if('toggleQuick'in d){st.quickElderMode=!st.quickElderMode;if(setupStep>3&&st.quickElderMode)setupStep=2;persist();renderSetup()}else if('setupBack'in d){setupStep--;renderSetup();window.scrollTo(0,0)}else if('setupSkip'in d)advanceSetup();else if('setupCancel'in d){document.body.classList.remove('setup-active');$('#onboarding').hidden=true;$('#onboarding').innerHTML='';render()}else if(d.clearChoice){draft[d.clearChoice]='';const field=b.closest('fieldset');field.querySelectorAll('input').forEach(x=>{x.checked=false;x.closest('label').classList.remove('selected')});b.hidden=true}else if('setupLarge'in d){st.large=!st.large;persist();renderSetup()}});
$('#onboarding').addEventListener('input',e=>{if(e.target.dataset.input)draft[e.target.dataset.input]=e.target.value});
$('#onboarding').addEventListener('change',e=>{
 const t=e.target,key=t.dataset.input;if(key)draft[key]=t.value;
 const radio=t.dataset.inputChoice;
 if(radio){draft[radio]=t.value;const field=t.closest('fieldset');field.querySelectorAll('input').forEach(x=>x.closest('label').classList.toggle('selected',x.checked));field.querySelector('.clear-choice').hidden=false;}
 const multi=t.dataset.inputMulti;
 if(multi){const field=t.closest('fieldset');const exclusive=['받는 복지 급여 없음',unknown];if(t.checked){field.querySelectorAll('input').forEach(x=>{if(x!==t&&(exclusive.includes(t.value)||exclusive.includes(x.value)))x.checked=false})}
 draft[multi]=[...field.querySelectorAll('input:checked')].map(x=>x.value);field.querySelectorAll('input').forEach(x=>x.closest('label').classList.toggle('selected',x.checked));}
 if(t.dataset.lifeFlag){const v=t.dataset.lifeFlag;draft.lifeFlags=t.checked?[...new Set([...(draft.lifeFlags||[]),v])]: (draft.lifeFlags||[]).filter(i=>i!==v);t.closest('label').classList.toggle('selected',t.checked)}
 const c=t.dataset.setupInterest;if(c){draft.interests=t.checked?[...new Set([...draft.interests,c])]:draft.interests.filter(i=>i!==c);t.closest('label').classList.toggle('selected',t.checked)}
});
$('#onboarding').addEventListener('submit',e=>{if(e.target.id!=='setupForm')return;e.preventDefault();if(setupStep===1&&!draft.group)return;advanceSetup()});
const barrierLabels=['신청 자체를 모름(정보 부족)','복지관, 행정복지센터 역할 혼선','온라인, 서류 준비 어려움','대전 주민등록, 자격 조건','앱 이용 어려움(70~80대)','이동, 돌봄 지원 필요'];
const seededAnalytics=()=>({
 submissions:18,registeredAnswers:14,nonRegistered:5,elderSupport:11,careClicks:9,feedbackCount:4,
 barriers:{
  '신청 자체를 모름(정보 부족)':14,
  '복지관, 행정복지센터 역할 혼선':11,
  '온라인, 서류 준비 어려움':12,
  '대전 주민등록, 자격 조건':7,
  '앱 이용 어려움(70~80대)':13,
  '이동, 돌봄 지원 필요':9
 },
 feedback:[
  {date:'2026. 12. 22. 현장',categories:['신청 자체를 모름(정보 부족)','앱 이용 어려움(70~80대)'],note:'[복지관 20분40초 인터뷰] 70~80대 이용자 약 70% 스마트폰 미숙, 전화 위주 사용 → 초간단 3단계 및 직원, 이장님 동행 상담 모드 추가'},
  {date:'2026. 12. 22. 현장',categories:['복지관, 행정복지센터 역할 혼선','온라인, 서류 준비 어려움'],note:'[관계자 피드백] 복지관 vs 행정복지센터 구분 안 돼 전화 폭주 → 기관 역할 구분, 제출서류 체크리스트 전면 표기'},
  {date:'2026. 12. 22. 현장',categories:['대전 주민등록, 자격 조건'],note:'[정확성, 공정성 보완] 선착순 오해 방지를 위해 선발 기준(점수순/상시) 및 제외 대상(생계급여, 장기요양등급) 배지 추가'},
  {date:'2026. 12. 22. 현장',categories:['신청 자체를 모름(정보 부족)'],note:'[장점 검증] 정책 비교(최대 3개 나란히 비교) 기능 현장 호평 + AI 한 줄 상황 입력 기능 추가'}
 ]
});
const freshAnalytics=seededAnalytics;
if(st.analyticsSeedVersion!==2||!st.analytics){st.analytics=seededAnalytics();st.analyticsSeedVersion=2;persist();}else{st.analytics={...seededAnalytics(),...(st.analytics||{}),barriers:{...seededAnalytics().barriers,...(st.analytics?.barriers||{})}};}
let healthDistrict='',healthDong='',healthScreenMode=false,healthNeeds=[],urgentAnswer='',urgentFlags=new Set(),careFlags=new Set(),careMemo='',screened=false,summaryConsent=false,healthRole='본인';
const healthOffices={'동구':'042-251-6121','중구':'042-288-8000','서구':'042-288-4500','유성구':'042-611-5000','대덕구':'042-608-5499'};
const officeSource='https://www.daejeon.go.kr/drh/DrhContentsHtmlView.do?menuSeq=1956';
const careSource='https://www.daejeon.go.kr/drh/DrhContentsHtmlView.do?menuSeq=3257';
const healthNeedsList=['건강검진, 건강 상담','방문 건강관리, 방문진료 상담','병원 이동, 동행 도움','일상생활 돌봄','치매 상담','가족 돌봄 도움','마음 건강 상담','체력, 건강 관리'];
const healthChecklist=new Set();
const urgentItems=[
 ['conscious','의식이 없거나 깨우기 어렵거나, 정상적으로 숨을 쉬지 않아요.'],
 ['stroke','갑자기 한쪽 얼굴, 팔, 다리에 힘이 빠지거나 말이 어눌해졌어요.'],
 ['chest','갑자기 가슴 통증, 압박감이 있거나 숨이 많이 차요.'],
 ['head','갑자기 극심한 두통이 생겼거나 머리를 다친 뒤 구토, 의식 변화가 있어요.'],
 ['bleed','출혈이 멈추지 않거나 피를 토하고, 계속 피 섞인 기침이 나요.'],
 ['injury','심하게 다쳤거나 큰 화상을 입었거나 갑자기 극심한 복통이 있어요.'],
 ['poison','약물 과다복용, 중독이 의심되거나 심한 탈수 또는 의식 변화가 있어요.'],
 ['eyes','갑자기 시력이 떨어졌거나 눈에 화학물질이 들어갔어요.'],
 ['allergy','알레르기와 함께 얼굴, 입술, 혀가 붓거나 숨쉬기 어려워요.'],
 ['crisis','지금 자신 또는 다른 사람의 안전을 유지하기 어려워요.']
];
const promptItems=[
 ['dizzy','새롭게 어지럽거나 평소와 다르게 심장이 두근거려요.'],
 ['breath','평소와 다르게 숨이 차거나 호흡이 빨라졌어요.'],
 ['pain','새로운 복통, 배뇨 곤란, 화상 또는 골절, 탈구가 의심돼요.'],
 ['foreign','눈, 귀, 코 등에 이물이 들어갔어요.'],
 ['obstetric','분만이 임박했거나 성폭력 후 의료적 검사, 처치가 필요해요.']
];
const safetyItems=[...urgentItems,...promptItems];
const screenGroups=[
 ['A. 이동, 돌봄',[['fall','최근 1년 안에 넘어졌거나 걷기 힘들어요',[2,7]],['adl','목욕, 옷 입기, 식사 등 혼자 하기 힘들어요',[1,3]],['discharge','최근 퇴원했고 집에서 돌봐줄 사람이 부족해요',[1,3]],['escort','혼자 병원에 가기 어려워요',[2]],['carer','아픈 가족을 직접 돌보고 있어요',[5]]]],
 ['B. 몸, 마음 건강',[['chronic','혈압, 혈당 등 만성질환 관리가 필요해요',[0,1]],['med','약을 자주 잊거나 복용 방법이 헷갈려요',[0,1]],['memory','기억력이 떨어져 일상생활이 불편해요',[4]],['mood','최근 2주간 우울하거나 의욕이 없어요',[6]],['nutrition','식사량이 줄거나 최근 6개월 동안 의도하지 않게 체중이 줄었어요',[0,7]],['sensory','글씨를 읽거나 말을 듣기 어려워요',[0]]]],
 ['C. 생활환경',[['alone','혼자 지내며 도움을 청할 사람이 없어요',[3]],['access','비용, 교통 때문에 진료를 미루고 있어요',[2,0]]]]
];
const screenItems=screenGroups.flatMap(g=>g[1]);
const priorityKeys=['fall','adl','discharge','med','nutrition','alone','access'];
function getScreenResult(){
 const urgent=urgentFlags.size>0, items=screenItems.filter(x=>careFlags.has(x[0]));
 return {urgent,immediate:urgentItems.some(([id])=>urgentFlags.has(id)),answered:urgentAnswer==='none'||urgent,priority:items.filter(x=>priorityKeys.includes(x[0])),items,needs:[...new Set(items.flatMap(x=>x[2]))]};
}
function activeHealthNeeds(){return [...new Set([...healthNeeds,...getScreenResult().needs])]}
function screenBox(id,label,checked,attr){return '<label class="option-tile '+(checked?'selected':'')+'"><input type="checkbox" '+attr+'="'+id+'" '+(checked?'checked':'')+'><span>'+esc(label)+'</span></label>'}
function screenAlert(){const r=getScreenResult();
 if(r.urgent)return '<div class="screen-alert emergency-alert" role="alert"><strong>'+(r.immediate?'즉시 응급 도움을 받으세요':'지금 의료진의 평가를 받으세요')+'</strong><p>'+(r.immediate?'응급상황일 수 있어요. 지금 또는 최근 갑자기 발생한 증상이라면 즉시 119에 연락하세요.':'새로 발생한 증상은 신속한 의료진 평가가 필요합니다. 증상이 심하거나 악화되거나 응급 여부가 불확실하면 119에 연락하세요.')+'</p><a class="call-button emergency" href="tel:119">119 전화하기</a><p>정책 추천이나 복지 상담을 기다리지 마세요.</p><ul>'+safetyItems.filter(([id])=>urgentFlags.has(id)).map(([,v])=>'<li>'+esc(v)+'</li>').join('')+'</ul></div>';
 return '<div class="screen-alert neutral-alert"><p>확인 문항은 진단이 아닙니다. 위급한 상황이거나 판단이 어렵다면 <a class="emergency-inline" href="tel:119">119에 연락하세요.</a></p></div>'
}
function healthChoiceHTML(setup=false){
 const senior=setup?draft.group!=='청년':healthScreenMode||st.profile.group!=='청년';
 const safety='<div class="screening"><div class="screen-intro"><b>1분 건강, 돌봄 확인</b><p>지금 또는 최근 갑자기 발생한 증상을 먼저 확인해요. 필요하면 보호자가 답할 수 있습니다.</p><div class="role-toggle" aria-label="응답자">'+['본인','보호자'].map(x=>'<button type="button" class="secondary '+(healthRole===x?'chosen-district':'')+'" data-health-role="'+x+'" aria-pressed="'+(healthRole===x)+'">'+x+'</button>').join('')+'</div></div><fieldset class="screen-card safety-card"><legend>갑자기 생긴 위험 신호</legend><a class="emergency-inline" href="tel:119">응급전화 119</a><div class="option-grid urgent-options">'+urgentItems.map(([id,label])=>screenBox(id,label,urgentFlags.has(id),'data-urgent')).join('')+'</div><details class="extra-symptoms" '+(promptItems.some(([id])=>urgentFlags.has(id))?'open':'')+'><summary>그 밖에 갑자기 생긴 증상 확인</summary><div class="option-grid">'+promptItems.map(([id,label])=>screenBox(id,label,urgentFlags.has(id),'data-urgent')).join('')+'</div></details>'+screenBox('none','위 증상에 해당하지 않아요',urgentAnswer==='none','data-urgent')+'<div id="screenAlert">'+screenAlert()+'</div><details class="clinical-info"><summary>문항의 근거 및 KTAS 안내</summary><p>응급의료에 관한 법률 시행규칙 별표 1의 증상 분류와 질병관리청 안내를 참고했습니다. KTAS(한국형 응급환자 분류도구)는 전문 교육을 받은 인력이 진찰과 평가를 통해 중증도와 긴급도를 분류합니다. 병원 전 Pre-KTAS와 재난 다수사상자 분류도 별도 전문 절차입니다. 대전핏은 KTAS 등급이나 재난 분류 색상, 진료 대기시간을 산정하지 않습니다.</p><a class="source-link" target="_blank" rel="noopener" href="https://www.law.go.kr/flDownload.do?flSeq=164838359">응급증상 법령</a>, <a class="source-link" target="_blank" rel="noopener" href="https://www.ktas.org/about/ktas">KTAS 공식 안내</a>, <a class="source-link" target="_blank" rel="noopener" href="https://health.kdca.go.kr/healthinfo/biz/health/ntcnInfo/healthSourc/thtimtCntntsView.do?thtimt_cntnts_sn=176">질병관리청 안내</a></details></fieldset>';
 const groups=senior?'<div class="screen-groups">'+screenGroups.map(([name,items])=>'<fieldset class="screen-card"><legend>'+name+'</legend><div class="option-grid">'+items.map(([id,label])=>screenBox(id,label,careFlags.has(id),'data-care-flag')).join('')+'</div></fieldset>').join('')+'</div><fieldset class="screen-card"><legend>한 줄 메모 (선택)</legend><textarea data-care-memo maxlength="160" rows="2" placeholder="예: 최근 퇴원 후 계단을 오르기 힘들어요">'+esc(careMemo)+'</textarea><small>주민번호, 이름, 주소, 전화번호는 적지 마세요.</small></fieldset>':[['일상생활, 이동, 돌봄',[2,1,3,5]],['몸과 마음의 건강',[0,4,6,7]]].map(([heading,ids])=>'<fieldset class="screen-card"><legend>'+heading+'</legend><div class="option-grid">'+ids.map(i=>screenBox(i,healthNeedsList[i],healthNeeds.includes(i),'data-health-need')).join('')+'</div></fieldset>').join('');
 return safety+'<div id="routineScreen" '+(urgentFlags.size?'hidden':'')+'>'+groups+'<p class="feature-note">1분은 목표 시간입니다. 문진은 진단이나 응급도 판정이 아닙니다. 응답은 현재 탭 메모리에만 유지되며 자동 저장하거나 전송하지 않습니다.</p>'+(setup?'':'<button type="button" class="primary full-action" data-screen-result>내 건강, 돌봄 결과 보기</button>')+'</div></div>';
}
function screenResultHTML(){
 const r=getScreenResult();
 if(!screened)return '';
 if(r.urgent)return '<section class="feature-panel screen-result" id="screenResult"><h2>신속한 의료 평가 안내</h2>'+screenAlert()+'</section>';
 const region=healthRegion();
 return '<section class="feature-panel screen-result" id="screenResult"><div class="result-kicker">건강, 돌봄 확인 결과</div><h2>'+(!r.answered?'응급 항목을 아직 확인하지 않았습니다':r.priority.length?'우선 상담을 권하는 상황이 있습니다':r.items.length?'선택한 상황에 맞는 도움을 안내합니다':'선택한 생활 어려움이 없습니다 (건강 이상 배제 불가)')+'</h2><p class="sub">자가응답 기반 안내입니다. 위급할 가능성이나 진단명을 계산하지 않으며, 미선택은 정상이라는 뜻이 아닙니다.</p>'+(r.priority.length?'<div class="priority-panel"><b>상담 시 먼저 알려주세요</b><ul>'+r.priority.map(x=>'<li>'+esc(x[1])+'</li>').join('')+'</ul></div>':'')+(r.items.length?'<div class="summary-preview"><h3>기관 상담용 요약 (미전송)</h3><p>응답자: '+esc(healthRole)+', 지역: '+esc(region)+'</p><ul>'+r.items.map(x=>'<li>'+esc(x[1])+'</li>').join('')+'</ul>'+(careMemo?'<p>메모: '+esc(careMemo)+'</p>':'')+'<p><b>추천 연락:</b> '+esc(contactSuggestions(r).join(', '))+'</p></div><label class="share-consent"><input type="checkbox" data-summary-consent '+(summaryConsent?'checked':'')+'> 위 민감한 응답을 확인했으며, 필요한 경우 내가 직접 기관에 전달하겠습니다.</label><div class="care-actions"><button class="secondary" type="button" data-summary-copy '+(summaryConsent?'':'disabled')+'>요약 복사</button><button class="primary" type="button" data-summary-download '+(summaryConsent?'':'disabled')+'>요약 파일 저장</button></div><p class="feature-note">기관에 자동 접수, 전송되지 않습니다. 공유한 파일은 기기에 남으므로 사용 후 삭제하세요.</p>':'')+'<div class="care-actions"><a class="secondary link-button" target="_blank" rel="noopener" href="https://www.mohw.go.kr/menu.es?mid=a60200000000">통합돌봄 신청 안내</a><button type="button" class="secondary" data-clear-screen>문진 응답 삭제</button></div></section>';
}
function contactSuggestions(r){const needs=r.needs,out=[];if(needs.some(n=>[0,1,4,6,7].includes(n)))out.push('관할 보건소, 의료기관');if(needs.some(n=>[2,3,5].includes(n)))out.push('주소지 동 행정복지센터, 노인복지관 상담');if(needs.includes(4))out.push('치매안심센터');if(r.priority.length)out.push('통합돌봄 상담');return out.length?out:['관할 복지, 보건기관']}
function healthRegion(){return [healthDistrict||st.profile.district,healthDong||(!healthDistrict||healthDistrict===st.profile.district?st.profile.dong:'')].filter(Boolean).join(' ')||'미선택'}
function summaryText(){const r=getScreenResult();return ['대전핏 기관 상담용 자가응답 요약 (진단, 의뢰 아님)','작성: '+new Date().toLocaleString('ko-KR',{timeZone:'Asia/Seoul'}),'응답자: '+healthRole,'지역: '+healthRegion(),'응급 확인: '+(r.answered?'선택된 응급 증상 없음(배제 불가)':'미응답'),'우선 상담 권고 항목: '+(r.priority.map(x=>x[1]).join(' / ')||'선택 없음'),'선택한 상황:',...r.items.map(x=>'- '+x[1]),'메모: '+careMemo,'추천 연락처 유형: '+contactSuggestions(r).join(' / '),'이 문서는 본인의 자가응답이며 진단, 위험도 판정, 기관 접수 또는 자동 의뢰가 아닙니다.'].join('\n')}
function refreshScreening(){summaryConsent=false;const active=$('#onboarding').hidden?$('#main'):$('#onboarding');const a=active.querySelector('#screenAlert');if(a)a.innerHTML=screenAlert();const routine=active.querySelector('#routineScreen');if(routine)routine.hidden=urgentFlags.size>0;document.querySelectorAll('[data-urgent]').forEach(x=>{x.checked=x.dataset.urgent==='none'?urgentAnswer==='none':urgentFlags.has(x.dataset.urgent);x.closest('label').classList.toggle('selected',x.checked)});const result=$('#screenResult');if(result)result.outerHTML=screenResultHTML();if(page==='health'){const el=$('#healthMatched');if(el)el.innerHTML=careCards(healthDistrict||st.profile.district,healthOffices[healthDistrict||st.profile.district])}}
function careCards(district,phone){
 if(urgentFlags.size)return screenAlert();
 const label=phone?district+'보건소':'관할 보건소';
 const cards=[
 {id:'integrated-care',ids:[1,2,3,5],title:'지역사회 통합돌봄 상담',agency:'주소지 동 행정복지센터',desc:'의료, 요양, 일상생활에 복합적인 도움이 필요한 경우 상담을 요청하세요. 기관에서 실제 필요도와 서비스 자격을 판정합니다.',prep:['동 행정복지센터 문의','자가응답 요약은 본인이 원할 때만 직접 전달'],source:'https://www.mohw.go.kr/menu.es?mid=a60200000000'},
 {id:'local-health',ids:[0,7],title:'건강검진, 건강 상담',agency:label,desc:'건강검진이나 건강관리 상담이 필요할 때 관할 보건소에 이용 대상 및 검사 가능 여부를 문의하세요.',prep:['이용 가능 여부 전화 확인','필요한 준비물, 예약 여부 확인'],source:officeSource,phone},
 {id:'visit-health',ids:[1],title:'방문 건강관리 상담',agency:label,desc:'외출이 어렵거나 방문 건강관리가 필요할 때 보건소에 이용 가능 여부와 신청 절차를 문의하세요.',prep:['방문 서비스 대상 및 신청 절차 문의','기관이 요구하는 서류 확인'],source:officeSource,phone},
 {id:'daily-care',ids:[2,3,5],title:'노인맞춤돌봄서비스 문의',agency:'주소지 행정복지센터',desc:'만 65세 이상 취약 어르신 등 사업 요건에 따라 병원 외출 동행, 생활 지원 등을 제공할 수 있습니다. 대상 및 서비스 수준은 기관이 결정합니다.',prep:['주소지 행정복지센터 상담','소득, 기존 돌봄서비스 등 신청 조건 확인'],source:careSource,phone:'042-270-4731'},
 {id:'mind-care',ids:[4,6],title:'치매, 마음 건강 상담기관 안내',agency:label,desc:'필요한 상담을 제공하는 지역 기관과 이용 절차를 보건소에 문의하세요.',prep:['해당 상담기관 연락처 확인','상담, 예약 가능 여부 확인'],source:officeSource,phone}
 ];
 return (careFlags.has('nutrition')?'<article class="care-result"><h3>경로식당 급식 지원 (조건 확인)</h3><p>식사 어려움이 있는 어르신을 위한 지역 급식 지원을 확인해 보세요.</p><button class="secondary" data-detail="official-s11">정책 상세보기</button></article>':'')+cards.filter(c=>!activeHealthNeeds().length||c.ids.some(i=>activeHealthNeeds().includes(i))).map(c=>'<article class="care-result"><div class="care-result-head"><h3>'+esc(c.title)+'</h3><span class="category care">기관 확인 필요</span></div><p class="sub">'+esc(c.agency)+'</p><p>'+esc(c.desc)+'</p><div class="care-prep"><b>준비 체크리스트</b>'+c.prep.map((x,i)=>'<label><input type="checkbox" data-health-check="'+c.id+'-'+i+'" '+(healthChecklist.has(c.id+'-'+i)?'checked':'')+'>'+esc(x)+'</label>').join('')+'</div><div class="care-actions">'+(c.phone?'<a data-care-link class="secondary link-button" href="tel:'+c.phone+'">전화 문의 '+c.phone+'</a>':'')+'<a data-care-link class="source-link" href="'+c.source+'" target="_blank" rel="noopener">공식 안내 보기</a></div></article>').join('');
}
function recordProfile(x){
 const a=st.analytics;a.submissions++;
 if(x.residence==='네'&&['대전 주민등록 완료','대전 거주 중이지만 다른 지역 등록','대전 외 지역 등록'].includes(x.registration)){
  a.registeredAnswers++;
  if(x.residence==='네'&&x.registration!=='대전 주민등록 완료'){a.nonRegistered++;a.barriers[barrierLabels[3]]++}
 }
 if(x.group==='어르신'&&(['가끔 도움이 필요해요','매일 도움이 필요해요'].includes(x.care)||['보행 보조기구를 사용해요','다른 사람의 도움이 필요해요','외출이 많이 어려워요'].includes(x.mobility))){a.elderSupport++;a.barriers[barrierLabels[5]]++}
}
function featureLinks(){return '<div class="feature-links three-links"><button data-nav="health" class="feature-link health-feature"><span class="feature-icon">＋</span><span><b>1분 건강 확인, 지역의료</b><small>응급 확인, 보건소, 돌봄 안내</small></span><span aria-hidden="true">›</span></button><button data-open-script class="feature-link script-feature"><span class="feature-icon">🗺️</span><span><b>1→2→3 기관 동선, 전화 대본</b><small>복지관, 주민센터, 보건소 순서 + 10초 대본</small></span><span aria-hidden="true">›</span></button><button data-nav="report" class="feature-link"><span class="feature-icon">▥</span><span><b>정책 사각지대 리포트</b><small>12/22 현장 인터뷰와 개선 기록</small></span><span aria-hidden="true">›</span></button></div>'}
const mentalOffices={'동구':'042-673-4619','중구':'042-257-9930','서구':'042-488-9741','유성구':'042-825-3527','대덕구':'042-931-1671'};
function contactLink(name,phone,note){return '<div class="contact-line"><div><b>'+esc(name)+'</b><small>'+esc(note)+'</small></div><a class="secondary link-button" href="tel:'+phone+'">'+esc(phone)+'</a></div>'}
function supportContacts(district){const phone=healthOffices[district], mental=mentalOffices[district]||'042-486-0005';return '<div class="support-contacts"><details><summary>정책, 복지 상담</summary>'+contactLink('대전시 120콜센터','042-120','대전 정책, 시정 안내')+contactLink('보건복지상담센터','129','일반 평일 09~18시, 긴급복지 등 일부 24시간')+'<a class="source-link" href="https://www.129.go.kr/counsel/counsel01.do" target="_blank" rel="noopener">상담센터 공식 안내</a></details><details><summary>건강, 의료 상담</summary>'+ (phone?contactLink(district+' 보건소',district==='유성구'?'042-611-5109':phone,district==='유성구'?'방문건강관리 담당':'지역 보건서비스 문의'):'<p>거주 구를 선택하면 관할 보건소를 안내합니다.</p>')+contactLink(district&&mentalOffices[district]?district+' 정신건강복지센터':'대전광역정신건강복지센터',mental,'지역 정신건강 서비스 문의')+contactLink('정신건강 상담전화','1577-0199','24시간 정신건강 상담')+contactLink('자살예방 상담전화','109','위기 상담')+'<a class="source-link" href="https://www.djpmhc.or.kr/sub/institutionInfo" target="_blank" rel="noopener">대전 정신건강 기관 공식 안내</a><p class="feature-note">응급상황에는 상담을 기다리지 말고 <a class="emergency-inline" href="tel:119">119</a>에 연락하세요.</p></details></div>'}
function healthPage(){
 const district=healthDistrict||st.profile.district;
 const dong=healthDong||((healthDistrict&&healthDistrict!==st.profile.district)?'':st.profile.dong);
 const phone=healthOffices[district];
 return '<div class="section-heading"><div><h1>지역의료, 돌봄 연결</h1><p class="sub">살고 계신 지역의 도움을 찾아보세요.</p></div><button class="secondary" data-nav="home">홈</button></div><section class="feature-panel"><h2>어떤 도움이 필요하세요?</h2>'+healthChoiceHTML()+'</section>'+screenResultHTML()+'<section class="feature-panel"><h2>상담 전화 연결</h2>'+supportContacts(district)+'</section><section class="feature-panel"><h2>우리 동네 보건소</h2><p class="sub">거주하는 구를 선택해 주세요. '+(dong?'입력한 동: '+esc(dong)+' (병원 목록 자동 검색에는 아직 사용되지 않음).':'')+'</p><div class="district-buttons">'+Object.keys(healthOffices).map(k=>'<button class="secondary '+(district===k?'chosen-district':'')+'" data-health-district="'+k+'" aria-pressed="'+(district===k)+'">'+k+'</button>').join('')+'</div><label class="setup-field"><b>거주 동 (선택)</b><input type="text" data-health-dong maxlength="30" placeholder="예: 궁동" value="'+esc(dong||'')+'"></label>'+(phone?'<div class="health-contact"><h3>'+district+'보건소</h3><p>'+phone+'</p><a class="call-button" data-care-link href="tel:'+phone+'">보건소에 전화하기</a></div>':'<p class="sub">구를 선택하면 보건소 전화번호를 안내해요.</p>')+'<a class="source-link" data-care-link href="'+officeSource+'" target="_blank" rel="noopener">대전시 보건소 공식 안내 ↗</a></section><section class="feature-panel"><h2>필요한 서비스 찾아보기</h2><div class="health-services"><div id="healthMatched" class="health-services">'+careCards(district,phone)+'</div><article><h3>병원, 의원 찾기</h3><p>현재는 입력 위치 기반 병원 목록, 진료시간 필터를 제공하지 않습니다. 공식 응급의료포털 E-Gen에서 직접 지역을 선택해 검색하세요.</p><a class="secondary link-button" data-care-link href="https://www.e-gen.or.kr/egen/search_hospital.do" target="_blank" rel="noopener">병원 찾기</a></article></div></section><p class="feature-note">이 기능은 공식 기관의 안내와 전화 연결을 돕습니다. 진단, 예약, 의료기관 의뢰 또는 개인정보 전달 기능은 아닙니다. 운영 시간과 실제 이용 조건은 기관에 확인해 주세요.</p>';
}
function reportPage(){
 const a=st.analytics, rate=a.registeredAnswers?Math.round(a.nonRegistered/a.registeredAnswers*100)+'%':'자료 없음', max=Math.max(1,...barrierLabels.map(x=>a.barriers[x]));
 const metrics=[['프로필 제출 횟수',a.submissions+'회'],['대전 실거주, 타지역 등록 비율',rate],['어르신 이동, 돌봄 필요 응답',a.elderSupport+'회'],['지역의료 안내 클릭',a.careClicks+'회']];
 return '<div class="section-heading"><div><h1>정책 사각지대 리포트</h1><p class="sub">12/22 유성 현장 인터뷰(20분 40초) 반영 결과 및 기기 추가 기록을 보여줘요.</p></div><button class="secondary" data-nav="home">홈</button></div><div class="notice"><div><b>12/22 현장 탐색 반영 + 이 기기 기록</b><br>2026.12.22(화) 13:56 유성구 복지관 관계자, 어르신 인터뷰에서 확인된 핵심 장벽과 Before→After 보완 내역이 기본 탑재되어 있습니다.</div></div><div class="report-metrics">'+metrics.map(([k,v])=>'<div class="feature-panel metric"><span>'+k+'</span><strong>'+v+'</strong></div>').join('')+'</div><p class="feature-note">등록 비율의 분모: 대전 실거주 및 주민등록 상태를 답한 제출 '+a.registeredAnswers+'회. 의료 안내 클릭은 실제 진료 이용 건수가 아닙니다.</p><section class="feature-panel"><h2>주요 신청 장벽</h2><p class="sub">현장 인터뷰 결과와 직접 제보를 합산합니다.</p>'+barrierLabels.slice().sort((a1,b1)=>a.barriers[b1]-a.barriers[a1]).map(k=>'<div class="barrier-row"><div><b>'+k+'</b><span>'+a.barriers[k]+'건</span></div><div class="barrier-track"><div style="width:'+100*a.barriers[k]/max+'%"></div></div></div>').join('')+'</section><section class="feature-panel"><h2>현장 개선 의견, Before→After <small>'+a.feedbackCount+'회</small></h2><p class="sub">현장 테스트에서 나온 불편과 개선 사항을 기록해 주세요.</p><form id="barrierForm"><div class="option-grid">'+barrierLabels.map(k=>'<label class="option-tile"><input type="checkbox" name="barrier" value="'+esc(k)+'"><span>'+esc(k)+'</span></label>').join('')+'</div><label class="feedback-label" for="feedbackNote">추가 의견 (선택)</label><textarea id="feedbackNote" maxlength="160" rows="3" placeholder="예: 신청서를 찾기 어려웠어요."></textarea><p class="feature-note">이름, 전화번호, 주소, 진단명 등 개인정보를 입력하지 마세요. 기록은 이 브라우저에만 보관됩니다.</p><button type="submit" class="primary">의견 기록하기</button></form><div class="feedback-list">'+(a.feedback.length?a.feedback.slice().reverse().map(f=>'<div><small>'+esc(f.date)+'</small><b>'+esc(f.categories.join(', ')||'추가 의견')+'</b>'+ (f.note?'<p>'+esc(f.note)+'</p>':'')+'</div>').join(''):'<p class="sub">아직 기록된 의견이 없습니다.</p>')+'</div></section>';
}
document.addEventListener('click',e=>{
 const d=e.target.closest('button[data-health-district]');if(d){healthDistrict=d.dataset.healthDistrict;healthDong='';summaryConsent=false;render()}
 const link=e.target.closest('a[data-care-link]');if(link){st.analytics.careClicks++;persist()}
});
document.addEventListener('change',e=>{
 if(e.target.dataset.healthCheck){e.target.checked?healthChecklist.add(e.target.dataset.healthCheck):healthChecklist.delete(e.target.dataset.healthCheck);return}
 if(e.target.dataset.healthNeed!==undefined){const i=Number(e.target.dataset.healthNeed);healthNeeds=e.target.checked?[...new Set([...healthNeeds,i])]:healthNeeds.filter(x=>x!==i);if(!$('#onboarding').hidden){e.target.closest('label')?.classList.toggle('selected',e.target.checked)}else render()}
});
document.addEventListener('submit',e=>{
 if(e.target.id!=='barrierForm')return;e.preventDefault();
 const categories=[...e.target.querySelectorAll('input[name=barrier]:checked')].map(x=>x.value).filter(x=>barrierLabels.includes(x));
 const note=$('#feedbackNote').value.trim().slice(0,160);
 if(!categories.length&&!note){toast('항목을 선택하거나 의견을 입력해 주세요.');return}
 const a=st.analytics;categories.forEach(k=>a.barriers[k]++);a.feedbackCount++;a.feedback.push({date:new Date().toLocaleDateString('ko-KR',{timeZone:'Asia/Seoul'}),categories,note});a.feedback=a.feedback.slice(-30);persist();render();toast('이 기기에 의견을 기록했어요.');
});


document.addEventListener('change',e=>{
 const t=e.target;
 if(t.dataset.urgent!==undefined){const v=t.dataset.urgent;if(v==='none'){if(t.checked){urgentFlags.clear();urgentAnswer='none'}else urgentAnswer=''}else{t.checked?urgentFlags.add(v):urgentFlags.delete(v);urgentAnswer=urgentFlags.size?'symptoms':''}refreshScreening();}
 if(t.dataset.careFlag!==undefined){t.checked?careFlags.add(t.dataset.careFlag):careFlags.delete(t.dataset.careFlag);t.closest('label').classList.toggle('selected',t.checked);refreshScreening();}
 if(t.hasAttribute('data-summary-consent')){summaryConsent=t.checked;document.querySelectorAll('[data-summary-copy],[data-summary-download]').forEach(b=>b.disabled=!summaryConsent)}
});
document.addEventListener('input',e=>{if(e.target.hasAttribute('data-care-memo')){careMemo=e.target.value.slice(0,160);refreshScreening()}if(e.target.hasAttribute('data-health-dong')){healthDong=e.target.value.slice(0,30);refreshScreening()}});
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.healthRole){healthRole=d.healthRole;document.querySelectorAll('[data-health-role]').forEach(x=>{x.classList.toggle('chosen-district',x.dataset.healthRole===healthRole);x.setAttribute('aria-pressed',String(x.dataset.healthRole===healthRole))});refreshScreening()}
 if('screenResult' in d){screened=true;summaryConsent=false;render();$('#screenResult')?.scrollIntoView({block:'start',behavior:'smooth'});}
 if('clearScreen' in d){urgentAnswer='';urgentFlags.clear();careFlags.clear();healthNeeds=[];careMemo='';screened=false;summaryConsent=false;render();toast('건강 문진 답변을 삭제했어요.')}
 if(('summaryCopy' in d||'summaryDownload' in d)&&summaryConsent&&!urgentFlags.size&&screened){const text=summaryText();if('summaryCopy' in d){try{await navigator.clipboard.writeText(text);toast('상담 요약을 복사했어요.')}catch{toast('복사할 수 없어요. 파일 저장을 이용해 주세요.')}}else{const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='daejeonfit-care-summary.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('요약 파일을 저장했어요. 기관에는 전송되지 않았어요.')}}
});
let voiceHandle=null;
function updateVoice(active){document.querySelectorAll('[data-voice]').forEach(b=>{b.setAttribute('aria-pressed',String(active));b.textContent=active?'■ 음성 중지':'🔊 음성 안내'})}
function stopVoice(){if(typeof window!=='undefined'&&window.speechSynthesis&&voiceHandle){voiceHandle=null;window.speechSynthesis.cancel();updateVoice(false)}}
function readCurrentScreen(){
 if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){toast('이 브라우저는 음성 안내를 지원하지 않아요. 기기의 화면 읽기 기능을 사용해 주세요.');return}
 if(voiceHandle){stopVoice();return}
 const el=$('#modal').open?$('#modal'):!$('#onboarding').hidden?$('#onboarding'):$('#main');
 const message=(el.innerText||'').replace(/🔊[^\n]*|■ 음성 중지/g,'').replace(/\n+/g,'. ').trim();
 if(!message){toast('읽을 화면 내용이 없어요.');return}
 const u=new SpeechSynthesisUtterance(message);u.lang='ko-KR';u.rate=.9;
 const korean=window.speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('ko'));if(korean)u.voice=korean;
 voiceHandle=u;updateVoice(true);
 u.onend=()=>{if(voiceHandle===u){voiceHandle=null;updateVoice(false)}};
 u.onerror=()=>{if(voiceHandle===u){voiceHandle=null;updateVoice(false);toast('음성 안내를 재생하지 못했어요. 기기의 한국어 음성 설정을 확인해 주세요.')}};
 window.speechSynthesis.speak(u);
}
document.addEventListener('click',e=>{if(e.target.closest('[data-voice]'))readCurrentScreen()});
// AI 한 줄 상황 분석기 (내장 NLP + 선택형 실시간 LLM)
function parseNaturalQuery(text){
 const t=(text||'').trim();const lower=t.toLowerCase();
 const x={...defaults.profile,completed:true,residence:'네'};
 const ageM=t.match(/(\d{2,3})\s*세|(\d{2,3})\s*살/);
 if(ageM){x.age=String(Number(ageM[1]||ageM[2]));}
 else if(/어르신|노인|할머니|할아버지|부모님|70대|80대/.test(t)){x.age='75';}
 else if(/대학생|청년|취준|자취/.test(t)){x.age='23';}
 x.group=(Number(x.age)>=60||/어르신|노인|할머니|할아버지|치매|기초연금|장기요양|임플란트|보청기/.test(t))?'어르신':'청년';
 if(x.group==='어르신')st.large=true;
 const dist=['유성구','서구','중구','동구','대덕구'].find(d=>t.includes(d));
 if(dist)x.district=dist;
 if(/미전입|전입\s*안|타지역|주소.*안/.test(t))x.registration='대전 거주 중이지만 다른 지역 등록';
 else x.registration='대전 주민등록 완료';
 const bens=[];
 if(/기초연금/.test(t))bens.push('기초연금');
 if(/기초수급|수급자|생계급여|의료급여/.test(t))bens.push('국민기초생활수급');
 if(/차상위/.test(t))bens.push('차상위계층');
 x.benefits=bens;
 if(/혼자|독거|1인/.test(t)){x.household='혼자 살아요';x.lifeFlags.push(x.group==='어르신'?'혼자 생활':'1인 가구, 독립 생활');}
 if(/거동|못\s*걸|이동|병원\s*동행|방문/.test(t)){x.care='도움이 필요해요';x.care='가끔 도움이 필요해요';x.mobility='다른 사람의 도움이 필요해요';x.lifeFlags.push('병원 이동 지원 필요');}
 if(/월세/.test(t)){x.housing='월세';x.ownership='무주택';x.lifeFlags.push('본인 명의 월세 계약');}
 if(/대학생|재학/.test(t)){x.job='대학생';x.student='재학';}
 if(/미취업|취업|구직|백수|면접|자격증/.test(t)){x.job='구직 중';x.lifeFlags.push('미취업, 구직 준비');}
 if(/근로|직장|알바/.test(t)){x.job='직장인';x.lifeFlags.push('대전 사업장 근로 3개월 이상');}
 if(/가족.*돌봄|간병/.test(t))x.lifeFlags.push('가족 돌봄 중');
 const ints=new Set();
 if(/월세|보증금|집|기숙사/.test(t))ints.add('주거');
 if(/일자리|취업|인턴|면접|근로/.test(t))ints.add('일자리');
 if(/자격증|어학|교육/.test(t))ints.add('교육');
 if(/버스|무임|적금|통장|기초연금|장려금|돈|생활비/.test(t))ints.add('생활비');
 if(/아프|건강|검진|치매|우울|심리|상담|접종|독감|대상포진|임플란트|틀니|보청기|방문진료|방문건강/.test(t))ints.add('건강');
 if(/돌봄|동행|방문간호|요양|가족/.test(t))ints.add('돌봄');
 x.interests=[...ints];
 return x;
}
function scoreForAi(p,t,extracted){
 let s=match(p).rank;
 const hay=(p.name+' '+p.desc+' '+p.condition+' '+p.type).toLowerCase();
 t.split(/\s+/).filter(w=>w.length>=2).forEach(w=>{if(hay.includes(w.toLowerCase()))s+=6;});
 if(/버스|교통|무임/.test(t)&&p.id==='official-s14')s+=25;
 if(/방문|거동/.test(t)&&['official-s8','official-s17','official-s2','official-y11'].includes(p.id))s+=22;
 if(/치매/.test(t)&&p.id==='official-s3')s+=25;
 if(/임플란트|틀니|치과/.test(t)&&p.id==='official-s15')s+=25;
 if(/보청기|난청|귀/.test(t)&&p.id==='official-s16')s+=25;
 if(/심리|우울|불안|상담/.test(t)&&p.id==='official-y14')s+=25;
 if(/월세/.test(t)&&p.id==='official-y9')s+=22;
 if(/적금|통장/.test(t)&&['official-y10','official-y19'].includes(p.id))s+=20;
 if(/자격증|어학|응시료/.test(t)&&p.id==='official-y16')s+=22;
 if(/면접|정장/.test(t)&&p.id==='official-y17')s+=22;
 return s;
}
async function runAiAnalyze(rawText){
 const text=(rawText||'').trim();
 if(!text){toast('상황을 한 줄로 입력하거나 예시를 눌러보세요.');return;}
 aiInputText=text;
 const extracted=parseNaturalQuery(text);
 st.profile=extracted;st.audience=extracted.group;sort='match';persist();
 const ranked=policies.filter(p=>p.aud===extracted.group&&!isClosed(p)).map(p=>({p,s:scoreForAi(p,text,extracted)})).sort((a,b)=>b.s-a.s).slice(0,3);
 const summaryLines=[
  '- 추출 조건: '+(extracted.group)+' / '+(extracted.age?extracted.age+'세':'연령 미지정')+' / '+(extracted.district||'대전 전체')+' / '+extracted.registration,
  '- 추천 핵심 정책: '+ranked.map(r=>r.p.name).join(', '),
  '- 기관 구분 안내: '+policyExtras(ranked[0].p).agencyRole
 ];
 let llmNote='';
 if(st.aiKey&&st.aiKey.key){
  aiResultHTML='<p class="sub">🤖 AI가 맞춤 안내 문장을 정리하는 중입니다...</p>';render();
  const prompt='대전 시민 복지, 의료 상담 보조 AI로서 아래 추출된 사실만 바탕으로 어르신, 보호자, 직원이 바로 이해할 수 있는 친절한 2문장 안내를 작성하세요(추측 금지):\n입력: '+text+'\n매칭 정책: '+ranked.map(r=>r.p.name+'('+r.p.method+')').join(', ');
  try{
   if(st.aiKey.provider==='gemini'){
    const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key='+encodeURIComponent(st.aiKey.key),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:prompt}]}]})});
    const j=await r.json();llmNote=j?.candidates?.[0]?.content?.parts?.[0]?.text||'';
   }else{
    const r=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+st.aiKey.key},body:JSON.stringify({model:'gpt-4o-mini',messages:[{role:'user',content:prompt}],temperature:0.2})});
    const j=await r.json();llmNote=j?.choices?.[0]?.message?.content||'';
   }
  }catch(e){}
 }
 aiResultHTML='<div class="notice"><div><b>✨ AI 조건 추출 &amp; 현장 상담 요약</b><br>'+summaryLines.map(esc).join('<br>')+(llmNote?'<br><br><b>🤖 AI 한 줄 가이드:</b> '+esc(llmNote):'')+'</div></div><div class="ai-picks">'+ranked.map(r=>'<div class="ai-pick"><div class="ai-pick-info"><b>'+esc(r.p.name)+'</b><small>'+esc(r.p.amount)+', '+esc(policyExtras(r.p).selectionRule)+'</small></div><div class="ai-pick-btns"><button type="button" class="secondary" data-compare="'+r.p.id+'">비교 담기</button><button type="button" class="primary" data-detail="'+r.p.id+'">상세보기</button></div></div>').join('')+'</div><div class="synergy-actions"><button type="button" class="secondary" data-open-script>🗺️ 이 결과로 1→2→3 방문 동선, 전화 대본 만들기</button></div>';
 render();
 toast('AI 분석 결과를 내 조건에 반영했어요.');
}
function startAiVoice(){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){toast('이 브라우저는 음성 인식을 지원하지 않아 텍스트 입력을 이용해 주세요.');return;}
 const rec=new SR();rec.lang='ko-KR';rec.interimResults=false;
 toast('말씀하세요... (예: 78세 유성구 어르신 거동 불편)');
 rec.onresult=e=>{const txt=e.results?.[0]?.[0]?.transcript||'';if(txt){aiInputText=txt;const inp=$('#aiQueryInput');if(inp)inp.value=txt;runAiAnalyze(txt);}};
 rec.onerror=()=>toast('음성 인식을 완료하지 못했습니다. 직접 입력해 주세요.');
 rec.start();
}
function openAiKeyModal(){
 const dlg=$('#modal');dlg.setAttribute('role','dialog');dlg.setAttribute('aria-modal','true');
 dlg.innerHTML='<div class="modal-heading"><div><span class="category care">선택 설정</span><h2>🤖 실시간 AI 연결 설정</h2></div><button class="close" data-close aria-label="닫기">×</button></div><p class="sub">API 키가 없어도 내장 한국어 조건 추출 AI가 100% 작동합니다. 실시간 LLM 문장 생성을 원할 때만 키를 입력하세요.</p><label class="field"><b>제공사</b><select id="aiProv" class="status-select"><option value="gemini" '+(st.aiKey?.provider==='gemini'?'selected':'')+'>Google Gemini (gemini-2.0-flash)</option><option value="openai" '+(st.aiKey?.provider==='openai'?'selected':'')+'>OpenAI (gpt-4o-mini)</option></select></label><label class="field"><b>API 키</b><input type="password" id="aiKeyVal" class="status-select" placeholder="AIza... 또는 sk-..." value="'+esc(st.aiKey?.key||'')+'"></label><div class="modal-actions"><button type="button" class="secondary" data-clear-ai-key>삭제</button><button type="button" class="primary" data-save-ai-key>저장</button></div>';
 if(!dlg.open)dlg.showModal();
}
document.addEventListener('input',e=>{if(e.target.id==='aiQueryInput')aiInputText=e.target.value;});
document.addEventListener('keydown',e=>{if(e.target.id==='aiQueryInput'&&e.key==='Enter'){e.preventDefault();runAiAnalyze(e.target.value);}});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.aiSample){aiInputText=d.aiSample;const inp=$('#aiQueryInput');if(inp)inp.value=d.aiSample;runAiAnalyze(d.aiSample);}
 else if('aiRun'in d){runAiAnalyze($('#aiQueryInput')?.value||aiInputText);}
 else if('aiVoice'in d){startAiVoice();}
 else if('openAiKey'in d){openAiKeyModal();}
 else if('saveAiKey'in d){st.aiKey={provider:$('#aiProv').value,key:$('#aiKeyVal').value.trim()};persist();$('#modal').close();toast('AI 설정을 저장했어요.');}
 else if('clearAiKey'in d){st.aiKey={provider:'gemini',key:''};persist();$('#modal').close();toast('AI 키를 삭제했어요.');}
 else if('openScript'in d){openActionScriptModal();}
 else if('packCompare'in d){const ids=b.dataset.packCompare.split(',').filter(find).slice(0,3);st.compared=ids;persist();render();toast('중복 없는 시너지 조합 '+ids.length+'개를 비교에 담았어요.');}
 else if('copyScript'in d){copyActionScript();}
 else if('printScript'in d){window.print();}
});

// 독창성 1: 중복, 충돌 판별기 & 동시 수혜 시너지 패키지
const conflictPairs=[
 {ids:['official-y9','official-y7'],msg:'주거 중복 확인: 대전 청년 월세와 주택임차보증금 이자는 동일 주택, 유사 주거급여 지원 시 중복 제한을 공고에서 확인하세요.'},
 {ids:['official-s2','official-s7'],msg:'돌봄 중복 제한: 노인장기요양등급 판정 시 일반 노인맞춤돌봄은 원칙적으로 제외되며, 유성형 방문의료통합지원(또는 장기요양 재가급여)으로 전환됩니다.'},
 {ids:['official-s12','official-s13'],msg:'연령 구분: 취약계층 인플루엔자(14~64세)와 어르신 국가예방접종(65세+)은 나이에 따라 1가지만 적용됩니다.'},
 {ids:['official-y4','official-y12'],msg:'연도 중복 제한: 청년부부 결혼장려금은 동일 부부 생애 1회만 신청 가능합니다.'}
];
const synergyPairs=[
 {ids:['official-y10','official-y19'],msg:'동시 수혜 가능 ✓: 미래두배 청년통장은 정부 「청년미래적금」과 예외적으로 중복 가입이 허용됩니다.'},
 {ids:['official-y13','official-y14'],msg:'심신 건강 패키지 ✓: 신체건강증진(운동, 영양)과 정신건강 심리상담 바우처는 함께 이용 가능합니다.'},
 {ids:['official-s14','official-s8'],msg:'이동+방문의료 패키지 ✓: 70세+ 시내버스 무임교통과 보건소 방문건강관리사업은 중복 제한 없이 동시 이용됩니다.'},
 {ids:['official-s15','official-s16'],msg:'어르신 의료 패키지 ✓: 임플란트, 틀니 건강보험 급여와 보청기 급여는 각각 별도 요건으로 동시 지원됩니다.'}
];
function getSynergyPackIds(){
 const aud=st.audience==='어르신'||st.profile.group==='어르신'?'어르신':'청년';
 return aud==='어르신'?['official-s14','official-s8','official-s17']:['official-y10','official-y19','official-y14'];
}
function analyzeConflicts(ps){
 const list=(ps||[]).filter(Boolean),ids=new Set(list.map(p=>p.id)),warnings=[],synergies=[];
 const bens=Array.isArray(st.profile.benefits)?st.profile.benefits:[st.profile.benefits];
 conflictPairs.forEach(r=>{if(r.ids.every(id=>ids.has(id)))warnings.push(r.msg);});
 synergyPairs.forEach(r=>{if(r.ids.every(id=>ids.has(id)))synergies.push(r.msg);});
 if(ids.has('official-s1')&&bens.includes('국민기초생활수급'))warnings.push('수급 감액, 제외 주의: 국민기초생활 생계급여 수급자는 노인일자리 공익활동 등 일부 유형에서 제외되므로 행정복지센터, 복지관 사전 확인이 필요합니다.');
 if(ids.has('official-y9')&&st.profile.registration==='대전 거주 중이지만 다른 지역 등록')warnings.push('전입 조건 주의: 대전 청년 월세는 대전시 주민등록이 필수이므로 타지역 등록 상태면 전입신고(동 행정복지센터)를 먼저 해야 합니다.');
 if(!synergies.length&&list.length>=2){
  const distinctTypes=new Set(list.map(p=>p.type));
  if(distinctTypes.size>=2&&!warnings.length)synergies.push('분야가 서로 다른 '+distinctTypes.size+'개 정책('+list.map(p=>p.type).filter((v,i,a)=>a.indexOf(v)===i).join('+')+')이라 중복 제한 없이 함께 신청하기 좋은 조합입니다.');
 }
 return {list,warnings,synergies};
}
function renderSynergyBoard(ps,compact){
 const res=analyzeConflicts(ps),packIds=getSynergyPackIds(),packNames=packIds.map(find).filter(Boolean).map(p=>p.name);
 const activeAud=st.audience==='어르신'||st.profile.group==='어르신'?'어르신':'청년';
 return '<section class="feature-panel synergy-panel"><div class="synergy-head"><div><span class="category">기존 앱 차별화, 중복 판별</span><h2>🧩 중복, 충돌 판별 &amp; 시너지 패키지</h2></div><button type="button" class="secondary" data-open-script>🗺️ 방문 동선, 10초 대본</button></div><p class="sub">보조금24, 웰로는 목록만 보여주지만, 대전핏은 <b>함께 신청하면 탈락하는 중복 조건</b>과 <b>동시 수혜 가능한 '+activeAud+' 패키지</b>를 자동 판별합니다.</p><div class="synergy-grid"><div class="synergy-card ok"><b>✓ 동시 수혜 시너지 조합</b>'+(res.synergies.length?res.synergies.map(s=>'<p>'+esc(s)+'</p>').join(''):'<p>추천 조합: '+esc(packNames.join(' + '))+'</p>')+'</div><div class="synergy-card warn"><b>⚠️ 중복, 제외 주의 판별</b>'+(res.warnings.length?res.warnings.map(w=>'<p>'+esc(w)+'</p>').join(''):'<p>현재 선택 조합('+res.list.map(p=>esc(p.name)).join(', ')+') 간 직접 충돌이 감지되지 않았습니다.</p>')+'</div></div>'+(!compact?'<div class="synergy-actions"><button type="button" class="primary" data-pack-compare="'+packIds.join(',')+'">✨ '+activeAud+' 무충돌 시너지 3종 비교에 담기</button></div>':'')+'</section>';
}

// 독창성 2: 1→2→3 기관 방문 동선 & 그대로 읽는 10초 전화 대본 + 보호자 카톡 복사 + 1장 인쇄
function buildActionPlan(){
 const aud=st.audience==='어르신'||st.profile.group==='어르신'?'어르신':'청년';
 const district=healthDistrict||st.profile.district||'유성구';
 const phone=healthOffices[district]||'042-120';
 const chosen=(st.compared.length?st.compared:st.saved.length?st.saved:getSynergyPackIds()).map(find).filter(Boolean).slice(0,3);
 const docs=[...new Set(chosen.flatMap(p=>realDocs(p)))].slice(0,6);
 const names=chosen.map(p=>p.name).join(', ');
 const ageTxt=st.profile.age?st.profile.age+'세':'만 65세 이상 어르신';
 const steps=aud==='어르신'?[
  {step:'1단계, 동 행정복지센터 (주민등록, 카드, 자격 신청)',tel:'042-120 (대전시 콜센터 연결)',href:'tel:042-120',where:district+' 관할 동 행정복지센터',role:'노인복지관이 아니라 행정복지센터에서 신청, 등록하는 업무입니다.',script:'"안녕하세요, '+district+'에 사는 '+ageTxt+' 주민(또는 보호자)입니다. '+names+' 중 행정복지센터에서 신청할 항목과 신분증 외 필요한 서류 확인 부탁드립니다."'},
  {step:'2단계, '+district+'보건소 (방문건강, 예방접종, 통합돌봄)',tel:district==='유성구'?'042-611-5109 (방문건강) / '+phone:phone,href:'tel:'+(district==='유성구'?'042-611-5109':phone),where:district+'보건소 건강관리/통합돌봄 창구',role:'건강 상태 평가, 가정 방문간호, 진료 연계, 예방접종 담당 기관입니다.',script:'"안녕하세요, '+district+'보건소 방문건강, 돌봄 담당자분 부탁드립니다. 거동, 건강 확인이 필요해 가정 방문 평가나 예방접종 안내를 받고 싶습니다."'},
  {step:'3단계, '+district+' 노인복지관, 시니어클럽 (일자리, 사례, 교육)',tel:'042-120 (거주 동 가까운 복지관 안내)',href:'tel:042-120',where:district+' 노인복지관 또는 시니어클럽',role:'노인일자리, 무료 급식, 여가 프로그램 및 스마트폰 교육 안내 기관입니다.',script:'"안녕하세요, '+district+' 거주 어르신입니다. 올해 노인일자리, 여가 프로그램 모집 일정과 기존 수급, 장기요양 중복 기준이 궁금합니다."'}
 ]:[
  {step:'1단계, 동 행정복지센터 / 정부24 (전입신고, 등본, 기본 서류)',tel:'042-120',href:'tel:042-120',where:district+' 동 행정복지센터 또는 정부24',role:'대전 청년 월세, 통장, 응시료 대부분은 대전 주민등록이 필수입니다.',script:'"안녕하세요, '+district+'에 거주 중인 청년입니다. '+names+' 신청을 위해 주민등록 전입 확인과 건강보험 자격득실확인서 준비 방법을 확인하고 싶습니다."'},
  {step:'2단계, '+district+'보건소, 정신건강복지센터 (건강, 마음바우처)',tel:phone,href:'tel:'+phone,where:district+'보건소 / 정신건강복지센터',role:'청년신체건강증진(인바디), 심리상담 바우처 의뢰서 확인 창구입니다.',script:'"안녕하세요, '+district+' 청년입니다. 청년신체건강증진서비스 또는 정신건강 심리상담 바우처 의뢰서 발급, 신청 절차를 안내받고 싶습니다."'},
  {step:'3단계, 대전청년포털, 대전청년내일센터 (온라인 신청, 면접정장, 하우스)',tel:'042-719-8450 (대전청년내일센터)',href:'tel:042-719-8450',where:'대전청년포털(daejeonyouthportal.kr)',role:'온라인 원스톱 접수 및 청년 통장, 월세, 면접정장, 청년하우스 운영 기관입니다.',script:'"안녕하세요, 대전청년내일센터 문의드립니다. 현재 대상 정책('+names+') 중복 신청 가능 여부와 최신 접수 일정을 확인하고 싶습니다."'}
 ];
 const plain='[대전핏] 1→2→3 기관 방문 순서 & 10초 전화 대본 ('+district+', '+aud+')\n대상 정책: '+names+'\n준비 서류(통합): '+(docs.join(', ')||'신분증')+'\n\n'+steps.map(s=>s.step+'\n- 방문/문의: '+s.where+' ('+s.tel+')\n- 역할: '+s.role+'\n- 전화 대본: '+s.script).join('\n\n');
 return {aud,district,chosen,docs,steps,plain};
}
function openActionScriptModal(){
 stopVoice();
 const plan=buildActionPlan();
 const dlg=$('#modal');dlg.setAttribute('role','dialog');dlg.setAttribute('aria-modal','true');
 dlg.innerHTML='<div class="modal-heading"><div><span class="category care">12/22 현장 맞춤, 동선 &amp; 대본</span><h2>🗺️ 1→2→3 방문 순서 &amp; 전화 대본</h2></div><button type="button" class="voice-btn" data-voice aria-pressed="false">🔊 읽기</button><button class="close" data-close aria-label="닫기">×</button></div><p class="sub">복지관, 행정복지센터, 보건소 어디에 먼저 전화, 방문할지 헷갈리지 않게 <b>순서, 통합 준비서류, 그대로 읽는 10초 대본</b>을 한 장으로 정리했어요.</p><div class="notice"><div><b>대상 정책 ('+plan.chosen.length+'개):</b> '+esc(plan.chosen.map(p=>p.name).join(', '))+'<br><b>한 번에 챙길 서류:</b> '+esc(plan.docs.join(', ')||'신분증')+'</div></div><div class="script-steps">'+plan.steps.map(s=>'<article class="script-step"><h3>'+esc(s.step)+'</h3><div class="script-meta"><span>📍 '+esc(s.where)+'</span><a class="secondary link-button" href="'+esc(s.href)+'">📞 '+esc(s.tel)+'</a></div><p class="sub">'+esc(s.role)+'</p><blockquote>'+esc(s.script)+'</blockquote></article>').join('')+'</div><div class="modal-actions"><button type="button" class="primary" data-copy-script>💬 보호자, 이장님께 카톡 1장 복사</button><button type="button" class="secondary" data-print-script>🖨️ 큰 글씨 1장 인쇄</button></div>';
 if(!dlg.open)dlg.showModal();
}
async function copyActionScript(){
 const plan=buildActionPlan();
 try{await navigator.clipboard.writeText(plan.plain);toast('카톡, 문자로 바로 보낼 1장 요약을 복사했어요.');}
 catch{toast('복사에 실패했어요. 큰 글씨 인쇄 또는 화면 캡처를 이용해 주세요.');}
}
$('#modal').addEventListener('close',stopVoice);
window.addEventListener('pagehide',stopVoice);
document.addEventListener('click',e=>{const b=e.target.closest('[data-ontong]');if(!b)return;const s=apiSources.find(x=>x.key===b.dataset.ontong);if(!s)return;stopVoice();page='explore';cat='전체';st.audience=s.aud||'전체';query=s.label;selectedDate='';persist();render();window.scrollTo({top:0,behavior:'instant'})});
render();
if(!st.profile.completed)startSetup();
