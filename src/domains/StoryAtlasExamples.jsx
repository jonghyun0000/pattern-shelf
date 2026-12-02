import React, { useState } from 'react'
import { CloudRain, Umbrella, MapPin } from 'lucide-react'
import './story-atlas-examples.css'

const examples = {
  "sparkline": {
    layout: "contrast", title: "예약 확인을 바꾸면",
    steps: [
      {label: "현재 ①", word: "전화 확인", detail: "담당자가 예약 한 건마다 전화를 걸어 시간을 다시 묻습니다."},
      {label: "가능성 ①", word: "화면 확인", detail: "예약 직후 이용자가 가능한 시간을 화면에서 확인합니다."},
      {label: "현재 ②", word: "변경 누락", detail: "변경 전화가 교대 시간에 들어오면 다음 담당자가 놓칩니다."},
      {label: "가능성 ②", word: "기록 공유", detail: "변경 기록을 공유한 두 담당자가 같은 예약을 확인합니다. 한 지점에서 시범 운영할 수 있습니다."},
    ],
  },
  "scqa": {
    layout: "steps", title: "반품이 늦어지는 이유",
    steps: [
      {label: "상황", word: "매일 회수", detail: "지금까지는 정해진 기사 한 명이 매일 반품을 회수했습니다."},
      {label: "변화", word: "요청 집중", detail: "특정 요일의 요청이 늘어 당일 회수가 어려워졌습니다."},
      {label: "질문", word: "어디에 증차?", detail: "어느 요일과 지역에 추가 회수 차량을 배정해야 할까요?"},
      {label: "답", word: "월요일 동부권", detail: "월요일 동부권에 한 대를 시험 배정하고 대기 시간을 비교합니다."},
    ],
  },
  "abt": {
    layout: "steps", title: "알림은 읽혔는데 예약은 줄었다",
    steps: [
      {label: "그리고", word: "열람 증가", detail: "예약 알림을 보냈고 열람 수도 늘었습니다."},
      {label: "하지만", word: "예약 감소", detail: "같은 기간에 예약 완료 수는 오히려 줄었습니다."},
      {label: "따라서", word: "이탈 조사", detail: "열람 뒤 일정 선택 화면에서 어디를 벗어나는지 조사합니다."},
    ],
  },
  "star": {
    layout: "steps", title: "반나절을 줄인 인수인계",
    steps: [
      {label: "상황", word: "이력 분산", detail: "문제 기록이 채팅방 세 곳에 흩어져 있었습니다."},
      {label: "과제", word: "인계 단축", detail: "내 역할은 다음 근무자가 이력을 찾는 시간을 줄이는 것이었습니다."},
      {label: "행동", word: "기록 통합", detail: "접수 시각·담당·다음 조치 세 항목으로 공용 양식을 만들었습니다."},
      {label: "결과", word: "시간 비교", detail: "예시 측정에서 인계 시간이 30분에서 15분으로 줄었습니다."},
    ],
  },
  "storyboard": {
    layout: "frames", title: "우산 대여소에서",
    steps: [
      {label: "비가 옴", word: "역 출구", detail: "열차에서 내린 승객이 출구 앞의 빗줄기를 바라봅니다."},
      {label: "빌림", word: "대여대", detail: "행선지를 확인한 뒤 우산 손잡이의 대여 표시를 읽습니다."},
      {label: "반환", word: "도착지", detail: "도착한 건물의 반환대에 우산을 꽂고 반납 확인을 봅니다."},
    ],
  },
  "audience-map": {
    layout: "focus", title: "같은 제안, 다른 청중",
    steps: [
      {label: "재무 담당", word: "투자 회수", detail: "필요한 근거는 설치비와 월 운영비, 이용률을 달리했을 때의 회수 기간입니다."},
      {label: "매장 운영", word: "현장 부담", detail: "필요한 근거는 설치 위치, 교대 시 확인할 항목과 고장 시 처리 절차입니다."},
      {label: "이용자", word: "수령 편의", detail: "필요한 근거는 영업시간 밖 수령 가능 여부와 인증 실패 뒤의 대안입니다."},
    ],
  },
  "call-to-action": {
    layout: "focus", title: "시범 지점 한 곳을 정해 주세요",
    steps: [
      {label: "누가", word: "지역 점장", detail: "시범 운영 권한과 현장 정보를 가진 지역 점장이 요청을 받습니다."},
      {label: "무엇을", word: "지점 한 곳 추천", detail: "후보 주소와 협의한 담당자 한 명을 회신합니다."},
      {label: "언제까지", word: "금요일 15시", detail: "금요일 15시까지 운영팀 공유 양식에 한 줄로 남깁니다."},
    ],
  },
  "why-now": {
    layout: "contrast", title: "지금 공동 배송을 시도하는 이유",
    steps: [
      {label: "이전 조건", word: "주문 분산", detail: "한 서점의 주문만으로는 정기 배송 경로를 유지하기 어려웠습니다."},
      {label: "달라진 조건", word: "공동 집하", detail: "여러 서점에서 같은 집하 시간대를 쓸 수 있다는 제안이 나왔습니다."},
      {label: "확인할 근거", word: "주문 밀도", detail: "최근 주문 주소와 제휴 의향을 확인해야 경로의 현실성을 판단할 수 있습니다."},
    ],
  },
  "pr-faq": {
    layout: "pages", title: "출시된 날을 먼저 써 보기",
    steps: [
      {label: "보도자료", word: "반납일 안내", detail: "가상의 출시 문구에서는 이용자가 어느 책을 언제 돌려줄지 확인하는 장면을 보여 줍니다."},
      {label: "고객 FAQ", word: "알림 변경", detail: "자주 오는 알림을 끄거나 하루 전 한 번으로 바꾸는 방법을 설명합니다."},
      {label: "운영 FAQ", word: "정보 갱신", detail: "반납 직후 알림을 중지할 수 있도록 대출 기록의 갱신 주기를 확인합니다."},
    ],
  },
  "premortem": {
    layout: "steps", title: "출시 첫 주에 접수가 멈췄다면",
    steps: [
      {label: "실패 가정", word: "접수 중단", detail: "가상 상황에서는 첫날 접속자가 몰려 신청 접수가 중단됐습니다."},
      {label: "가능한 원인", word: "대기열 없음", detail: "동시 요청이 한꺼번에 처리 단계로 넘어갔다는 설명을 검토합니다."},
      {label: "예방 조치", word: "부하 점검", detail: "시험 요청량, 경보 기준과 담당자를 정해 공개 전 점검합니다."},
    ],
  },
  "four-ls": {
    layout: "quadrants", title: "시범 운영을 돌아보며",
    steps: [
      {label: "Loved", word: "수량 공유", detail: "예약 수량을 조리팀이 아침에 바로 확인할 수 있었습니다."},
      {label: "Loathed", word: "중복 입력", detail: "현장 변경을 예약표와 조리표에 두 번 적어야 했습니다."},
      {label: "Learned", word: "변경 시점", detail: "대부분의 취소가 마감 직전 10분에 모인다는 점을 알았습니다."},
      {label: "Longed for", word: "취소 연동", detail: "다음 운영에서는 취소가 조리표에 자동으로 반영되길 바랍니다."},
    ],
  },
  "what-so-what": {
    layout: "steps", title: "안내문 테스트를 해석하기",
    steps: [
      {label: "무엇을 봤나", word: "두 번 읽음", detail: "참가자 세 명이 같은 분기점에서 표지판을 두 번 읽었습니다."},
      {label: "어떤 의미인가", word: "방향 혼동 가능", detail: "화살표가 두 통로 중 어디를 뜻하는지 불명확했을 수 있습니다."},
      {label: "다음 행동은", word: "표지 비교", detail: "화살표 위치를 바꾼 두 버전으로 같은 지점에서 다시 관찰합니다."},
    ],
  },
  "how-might-we": {
    layout: "focus", title: "기다리는 시간을 알려줄 방법은?",
    steps: [
      {label: "너무 넓음", word: "경험 개선", detail: "“모든 민원 경험을 개선하려면?”은 다뤄야 할 범위가 넓습니다."},
      {label: "너무 좁음", word: "앱 제작", detail: "“대기 알림 앱을 만들려면?”은 시작할 때 해법을 정해 버립니다."},
      {label: "탐색 가능", word: "순서 예측", detail: "“어떻게 하면 기다리는 사람이 자기 차례를 가늠할 수 있을까?”는 표지판과 문자 등 여러 대안을 남깁니다."},
    ],
  },
  "project-poster": {
    layout: "poster", title: "예약 변경 절차 개선",
    steps: [
      {label: "문제", word: "변경 문의 반복", detail: "고객이 예약 변경 가능 시간을 몰라 고객센터로 문의합니다."},
      {label: "근거", word: "문의 기록", detail: "문의 기록에서 변경 기한 관련 질문을 찾아 기간별로 셉니다."},
      {label: "가정", word: "표시 위치", detail: "기한이 결제 뒤 화면에만 보이는 점이 원인인지 확인해야 합니다."},
      {label: "실험", word: "예약 전 표시", detail: "예약 직전에 기한을 추가하고 다음 주 문의 유형을 비교합니다."},
    ],
  },
  "pechakucha": {
    layout: "reel", title: "도서관의 밤, 20개 장면",
    steps: [
      {label: "첫 장", word: "00:00", detail: "첫 장에서는 도서관이 문을 여는 장면과 오늘 따라갈 사람을 소개합니다."},
      {label: "중간 장", word: "03:00", detail: "10번째 장이 시작되는 3분에 오후 교대 장면으로 넘어갑니다."},
      {label: "마지막 장", word: "06:20", detail: "20번째 장은 6분 20초에 시작하며 6분 40초에 발표가 끝납니다."},
    ],
  },
  "test-card": {
    layout: "poster", title: "사전 주문을 이용할까?",
    steps: [
      {label: "가설", word: "미리 주문", detail: "출근길 고객은 줄을 줄이기 위해 전날 주문할 것이다."},
      {label: "방법", word: "예약 링크", detail: "한 지점의 기존 고객 40명에게 일주일간 예약 링크를 제공합니다."},
      {label: "측정", word: "실제 주문", detail: "링크를 받은 사람 중 한 번 이상 예약한 사람 수를 셉니다."},
      {label: "기준", word: "10명 이상", detail: "가상 기준은 40명 중 10명 이상입니다. 결과를 보기 전에 정합니다."},
    ],
  },
  "learning-card": {
    layout: "poster", title: "사전 주문 실험을 마친 뒤",
    steps: [
      {label: "기대", word: "10명 이상", detail: "사전에 합의한 기준은 일주일에 고객 10명 이상이 예약하는 것이었습니다."},
      {label: "관찰", word: "실제 6명", detail: "예시 실험에서는 초대받은 40명 중 6명이 실제로 예약했습니다."},
      {label: "해석", word: "시간대 확인", detail: "지정한 수령 시간대가 좁았을 가능성은 후속 인터뷰로 확인합니다."},
      {label: "다음 결정", word: "시간 선택 시험", detail: "수령 시간 선택지를 늘린 작은 실험을 먼저 진행합니다."},
    ],
  },
  "a3-report": {
    layout: "spread", title: "오배송 원인과 대책",
    steps: [
      {label: "현재 상태", word: "비슷한 포장", detail: "비슷한 상자가 옆 선반에 있어 다른 규격이 출고된 기록이 있습니다."},
      {label: "원인 조사", word: "표식 판독", detail: "작업자가 실제로 규격 표식을 구분할 수 있는지 현장에서 확인합니다."},
      {label: "대책", word: "선반 분리", detail: "표식 판독이 원인으로 확인되면 규격별 선반을 나누고 라벨을 바꿉니다."},
      {label: "추적", word: "출고 기록", detail: "변경 전후의 출고 건수와 오배송 건수를 같은 기준으로 비교합니다."},
    ],
  },
  "double-diamond": {
    layout: "diamonds", title: "교내 분실물 찾기",
    steps: [
      {label: "발견", word: "분실자 관찰", detail: "분실자와 보관 담당자를 만나 언제 어디서 찾는지 폭넓게 조사합니다."},
      {label: "정의", word: "장소 정보", detail: "여러 관찰에서 “어디에 보관되는지 모른다”는 문제를 우선 다룹니다."},
      {label: "개발", word: "대안 세 가지", detail: "공용 목록, 현장 표지, 문자 알림 등 여러 해결책을 탐색합니다."},
      {label: "전달", word: "현장 시험", detail: "작은 현장 시험으로 회수 가능성을 확인하고 적용 대상을 정합니다."},
    ],
  },
  "service-blueprint": {
    layout: "lanes", title: "도서관 예약 도서 수령",
    steps: [
      {label: "고객", word: "예약 신청 / 책 수령", detail: "고객은 앱으로 도서를 신청하고 안내를 받으면 창구에서 수령합니다."},
      {label: "현장 직원", word: "접수 안내 / 신원 확인", detail: "창구 직원은 고객에게 접수 결과를 안내하고 수령 때 신원을 확인합니다."},
      {label: "후방 시스템", word: "재고 할당 / 대출 전환", detail: "고객에게 보이지 않는 곳에서 재고를 묶고 도서 상태를 대출 중으로 바꿉니다."},
    ],
  },
  "journey-map": {
    layout: "journey", title: "처음으로 공방 수업을 예약하는 사람",
    steps: [
      {label: "검색", word: "관심", detail: "주말 수업을 찾는 고객은 공방 사진을 보며 해보고 싶은 작업을 고릅니다."},
      {label: "비교", word: "불확실", detail: "재료비 포함 여부가 달라 최종 금액을 비교하기 어렵습니다."},
      {label: "신청", word: "안심", detail: "결제 전에 총액과 준비물을 함께 확인하면 필요한 정보를 갖고 신청할 수 있습니다."},
    ],
  },
  "empathy-map": {
    layout: "quadrants", title: "새 키오스크를 쓰는 방문객",
    steps: [
      {label: "말", word: "“끝난 건가요?”", detail: "결제 뒤 화면을 보며 방문객이 실제로 한 말을 적습니다."},
      {label: "행동", word: "화면 재확인", detail: "화면과 카드 단말기를 번갈아 세 번 본 행동을 기록합니다."},
      {label: "생각", word: "승인 여부?", detail: "승인 여부를 확인하고 싶었을 것이라는 추정은 후속 질문으로 확인합니다."},
      {label: "감정", word: "망설임 추정", detail: "표정만 보고 감정을 확정하지 않고 본인이 어떻게 느꼈는지 묻습니다."},
    ],
  },
  "stakeholder-map": {
    layout: "rings", title: "공유 작업실을 운영하는 사람들",
    steps: [
      {label: "중심", word: "작업실 이용자", detail: "공간을 예약하고 실제로 작업하는 사람이 서비스의 중심입니다."},
      {label: "직접 관계", word: "공간 운영자", detail: "출입 안내와 점검을 맡아 이용자와 직접 만납니다."},
      {label: "간접 관계", word: "건물 관리자", detail: "이용자와 매번 만나지 않아도 출입 가능 시간과 시설 사용 조건에 영향을 줍니다."},
    ],
  },
  "offering-map": {
    layout: "radial", title: "수리점이 제공하는 일",
    steps: [
      {label: "점검", word: "상태 진단", detail: "수리 전에 마모 상태와 수리가 필요한 부위를 알려 줍니다."},
      {label: "수리", word: "부품 교체", detail: "진단 결과에 따라 규격에 맞는 부품을 교체합니다."},
      {label: "사후 관리", word: "재점검 예약", detail: "수리 뒤 문제가 남았는지 확인할 재점검 일정을 제공합니다."},
    ],
  },
  "affinity-map": {
    layout: "clusters", title: "예약 인터뷰의 메모 분류",
    steps: [
      {label: "시간", word: "마감·변경", detail: "“마감이 몇 시인지 모르겠다”와 “변경 가능 시간이 짧다”는 시간 조건에서 만납니다."},
      {label: "비용", word: "총액·환불", detail: "“총액이 뒤에 나온다”와 “환불 금액이 궁금하다”는 지불 조건으로 모입니다."},
      {label: "준비", word: "주소·준비물", detail: "“어디로 가야 하나”와 “무엇을 가져오나”는 방문 준비에 함께 놓습니다."},
    ],
  },
  "concept-map": {
    layout: "propositions", title: "예약과 재고의 관계",
    steps: [
      {label: "예약 → 좌석", word: "점유한다", detail: "‘확정 예약은 좌석을 점유한다’라는 한 문장이 성립합니다."},
      {label: "취소 → 좌석", word: "해제한다", detail: "‘예약 취소는 좌석 점유를 해제한다’는 반대 방향의 변화를 설명합니다."},
      {label: "좌석 → 정원", word: "제한한다", detail: "‘이용 가능 좌석 수는 추가 예약의 정원을 제한한다’는 제약을 나타냅니다."},
    ],
  },
  "mind-map": {
    layout: "radial", title: "동네 장터 아이디어",
    steps: [
      {label: "장소", word: "광장·실내", detail: "광장이 우천 시 대체 가능한 실내와 연결되는지 봅니다."},
      {label: "참여자", word: "판매자·방문객", detail: "판매자 모집 채널과 방문객 안내 방식을 각각 적습니다."},
      {label: "운영", word: "전기·동선", detail: "부스 전력 수요와 출입 동선 점검을 세부 가지로 둡니다."},
    ],
  },
  "fishbone": {
    layout: "fishbone", title: "픽업 대기 시간이 길다",
    steps: [
      {label: "사람", word: "인계 지연", detail: "교대 직후 대기 시간이 유독 길어지는지 시간대 기록으로 확인합니다."},
      {label: "절차", word: "확인 중복", detail: "직원이 주문 번호를 몇 번 확인하는지 실제 접수 과정을 관찰합니다."},
      {label: "장비", word: "출력 대기", detail: "프린터 대기열과 픽업 지연이 같은 시각에 늘었는지 대조합니다."},
    ],
  },
  "five-whys": {
    layout: "stair", title: "정기 안내가 발송되지 않았다",
    steps: [
      {label: "왜 1", word: "대상 0건", detail: "발송 기록에 선택 대상 수가 0으로 남았는지 확인합니다."},
      {label: "왜 2", word: "목록 비어 있음", detail: "대상 목록을 생성하는 직전 단계가 빈 결과를 내놓았는지 봅니다."},
      {label: "왜 3", word: "갱신 누락", detail: "입력 파일이 약속한 시각에 들어왔는지 대조합니다."},
      {label: "왜 4", word: "담당 공백", detail: "교대 기록에서 갱신 업무의 담당자를 확인합니다."},
      {label: "왜 5", word: "대체 절차 없음", detail: "담당자가 비면 누가 확인하는지 절차서와 실제 인수인계를 대조합니다."},
    ],
  },
  "swimlane": {
    layout: "handoff", title: "교환 요청이 넘어가는 곳",
    steps: [
      {label: "고객", word: "교환 접수", detail: "고객이 사유와 주문 번호를 제출할 때 흐름이 시작됩니다."},
      {label: "상담", word: "대상 확인", detail: "상담 담당자는 교환 조건을 확인하고 창고에 출고 요청을 넘깁니다."},
      {label: "창고", word: "출고 처리", detail: "창고에서 교환품을 발송한 시점에 고객에게 운송 정보를 보냅니다."},
    ],
  },
  "venn": {
    layout: "venn", title: "두 워크숍의 신청자",
    steps: [
      {label: "글쓰기만", word: "민지", detail: "민지는 글쓰기 수업만 신청해 왼쪽 바깥 영역에 놓입니다."},
      {label: "두 수업", word: "수현", detail: "수현은 두 수업 모두 신청해 겹치는 부분에 한 번만 표시합니다."},
      {label: "촬영만", word: "준호", detail: "준호는 촬영 수업만 신청해 오른쪽 바깥 영역에 놓입니다."},
    ],
  },
  "org-chart": {
    layout: "org", title: "공간 운영팀의 보고 체계",
    steps: [
      {label: "총괄", word: "운영 책임자", detail: "현장팀과 홍보팀의 업무를 함께 조율하는 상위 책임자입니다."},
      {label: "현장", word: "현장팀", detail: "현장팀은 방문객 응대와 시설 운영을 맡아 총괄에게 보고합니다."},
      {label: "홍보", word: "홍보팀", detail: "홍보팀은 공지와 외부 홍보를 맡으며 현장팀과 같은 보고 단계에 있습니다."},
    ],
  },
  "system-context": {
    layout: "hub", title: "예약 시스템의 경계",
    steps: [
      {label: "수강자", word: "좌석 신청", detail: "수강자는 예약 시스템을 이용해 강의를 찾고 좌석을 신청합니다."},
      {label: "결제사", word: "결제 승인", detail: "예약 시스템은 결제사에서 승인 결과를 받아 유료 신청 상태를 갱신합니다."},
      {label: "메일 서비스", word: "확정 통지", detail: "예약 시스템은 외부 메일 서비스에 요청해 확정 안내를 보냅니다."},
    ],
  },
  "sequence": {
    layout: "sequence", title: "예약 확인 응답의 순서",
    steps: [
      {label: "사용자 → 앱", word: "예약 선택", detail: "사용자가 앱에 예약할 상품과 시간을 선택합니다."},
      {label: "앱 → 서버", word: "좌석 요청", detail: "앱이 선택한 상품과 시간으로 좌석 확보를 요청합니다."},
      {label: "서버 → 앱", word: "확정 응답", detail: "서버가 확정 번호를 앱에 돌려준 뒤에 화면에 완료를 표시할 수 있습니다."},
    ],
  },
  "state-machine": {
    layout: "cycle", title: "예약 상태를 바꾸는 사건",
    steps: [
      {label: "대기", word: "승인 수신", detail: "결제 대기 상태에서 승인 이벤트가 도착하면 예약이 확정됩니다."},
      {label: "확정", word: "고객 취소", detail: "취소 가능한 기한 안에 고객 취소가 접수되면 취소 상태로 이동합니다."},
      {label: "취소", word: "종료", detail: "이 예시에서는 취소된 예약이 같은 예약 번호로 다시 확정되지 않습니다."},
    ],
  },
  "sipoc": {
    layout: "flow", title: "도서 구매 신청의 범위",
    steps: [
      {label: "공급자", word: "이용자", detail: "여기서 다루는 업무의 입력인 구매 신청 정보를 이용자가 제공합니다."},
      {label: "입력", word: "신청서", detail: "서명, 저자, 신청 사유가 적힌 신청서가 들어옵니다."},
      {label: "절차", word: "검토·승인", detail: "담당자가 소장 여부와 기준을 검토하고 승인 여부를 정합니다."},
      {label: "출력", word: "검토 결과", detail: "승인 여부와 근거를 담은 검토 결과가 나옵니다."},
      {label: "고객", word: "구매 담당", detail: "승인된 결과를 다음 업무의 구매 담당자가 받아 발주에 활용합니다."},
    ],
  },
  "logic-model": {
    layout: "flow", title: "독서 프로그램을 평가하는 기준",
    steps: [
      {label: "투입", word: "진행자·책", detail: "진행 시간과 보유 도서는 프로그램이 활용할 수 있는 자원입니다."},
      {label: "활동", word: "독서 모임", detail: "담당자가 매주 모임을 열어 읽기와 토론을 진행합니다."},
      {label: "산출", word: "모임 횟수", detail: "실제로 열린 모임 수와 참여 인원은 활동의 직접 결과로 셉니다."},
      {label: "성과", word: "독서 지속", detail: "참여자가 모임 뒤에도 책 읽기를 지속하는지는 후속 조사로 살펴봅니다."},
    ],
  },
  "opportunity-tree": {
    layout: "tree", title: "첫 수업 참여율 높이기",
    steps: [
      {label: "성과", word: "첫 수업 참여율", detail: "첫 수업에 실제로 온 신청자의 비율을 높이고 싶습니다."},
      {label: "기회", word: "입구 찾기", detail: "초행자가 건물에 도착해도 출입구를 찾지 못한다는 인터뷰 근거가 있습니다."},
      {label: "해결책", word: "입구 사진·지도", detail: "입구 사진 안내와 동선 지도는 같은 기회를 다루는 서로 다른 해법입니다."},
      {label: "가정 검증", word: "길찾기 시험", detail: "처음 온 사람이 입구 사진만으로 입구를 찾는지 현장에서 관찰합니다."},
    ],
  },
  "driver-diagram": {
    layout: "tree", title: "예약 누락 줄이기",
    steps: [
      {label: "목표", word: "누락 감소", detail: "정해진 기간에 확정 예약이 전달되지 않는 비율을 줄입니다."},
      {label: "주요 동인", word: "정보 전달", detail: "예약 정보가 필요한 사람에게 도달하는 정도가 목표에 영향을 줍니다."},
      {label: "세부 동인", word: "연락처 정확성", detail: "정확한 연락처가 정보 전달의 전제라는 가설을 둡니다."},
      {label: "변화", word: "입력 재확인", detail: "연락처 확인 문구를 추가하고 오입력과 누락이 달라지는지 시험합니다."},
    ],
  },
  "daci": {
    layout: "roles", title: "운영 시간 변경을 누가 결정할까?",
    steps: [
      {label: "추진자", word: "운영 매니저", detail: "운영 매니저가 자료를 모으고 결정 일정을 관리합니다."},
      {label: "승인자", word: "센터장", detail: "센터장이 운영 연장 여부를 최종 결정합니다."},
      {label: "기여자", word: "현장 팀장", detail: "현장 팀장은 필요한 인력과 실제 문의량을 전달합니다."},
      {label: "공유 대상", word: "예약 담당", detail: "예약 담당자는 결정 사항을 전달받아 안내 시간을 갱신합니다."},
    ],
  },
  "pdca": {
    layout: "loop", title: "도서 반납 안내문 개선",
    steps: [
      {label: "계획", word: "목표·기준", detail: "안내문 변경으로 기한 문의가 줄어드는지 볼 기간과 기준을 정합니다."},
      {label: "실행", word: "한 지점 시험", detail: "한 지점에서 한 주 동안 새 안내 문구를 시험합니다."},
      {label: "확인", word: "문의 비교", detail: "변경 전후의 방문자 수와 기한 관련 문의 수를 함께 봅니다."},
      {label: "조치", word: "확대·재시험", detail: "개선이 유지되면 표준 안내로 옮기고, 효과가 불분명하면 문구를 조정해 다시 시험합니다."},
    ],
  },
  "trade-offs": {
    layout: "scales", title: "시범 서비스의 양보 가능 범위",
    steps: [
      {label: "일정", word: "고정", detail: "행사 당일에 사용해야 하므로 처음 공개하는 날짜를 지킵니다."},
      {label: "기능", word: "조정 가능", detail: "필수 예약과 취소만 남기고 통계 화면은 다음 배포로 보낼 수 있습니다."},
      {label: "비용", word: "한도 내 조정", detail: "추가 지출은 예비비 상한과 승인 담당자 확인 범위 안에서만 검토합니다."},
    ],
  },
  "goal-signal-measure": {
    layout: "flow", title: "예약 절차가 쉬워졌는지 확인하기",
    steps: [
      {label: "목표", word: "혼자 예약", detail: "처음 방문한 사람도 직원 도움 없이 예약을 마치는 것이 목표입니다."},
      {label: "신호", word: "도움 없이 완료", detail: "첫 이용자가 도움을 요청하지 않고 예약을 끝내는 행동이 관찰됩니다."},
      {label: "측정", word: "첫 이용 완료율", detail: "관찰 기간에 도움 없이 완료한 첫 이용자 수를 관찰한 전체 첫 이용자 수로 나눕니다."},
    ],
  },
  "decision-record": {
    layout: "pages", title: "알림을 대기열로 처리한 이유",
    steps: [
      {label: "맥락", word: "요청 지연", detail: "외부 메일 응답을 기다리는 동안 예약 완료 응답도 지연됐습니다."},
      {label: "결정", word: "대기열 분리", detail: "수락된 결정은 예약 기록을 저장한 뒤 알림을 별도 대기열에서 처리하는 것입니다."},
      {label: "결과", word: "재처리 필요", detail: "사용자 응답은 빨라질 수 있지만 실패 작업을 확인하고 재처리하는 운영 책임이 생깁니다."},
    ],
  }
}

function Tile({ step, on = false, style }) {
  return <div className={'sa-tile' + (on ? ' sa-on' : '')} style={style}><small>{step.label}</small><b>{step.word}</b></div>
}

const sceneIcons = [CloudRain, Umbrella, MapPin]

function StoryDiagram({ model, index }) {
  const { layout, steps } = model
  const active = steps[index]
  const tiles = steps.map((s,i) => <Tile key={s.label} step={s} on={i === index} />)
  switch (layout) {
    case 'contrast':
      return <div className="sa-contrast">{steps.map((s,i) => <div key={s.label} className={i % 2 ? 'sa-high' : 'sa-low'}><Tile step={s} on={i===index}/></div>)}</div>
    case 'steps':
    case 'flow':
      return <div className={'sa-flow sa-n'+steps.length}>{steps.map((s,i) => <React.Fragment key={s.label}>{i>0 && <i>›</i>}<Tile step={s} on={i===index}/></React.Fragment>)}</div>
    case 'frames':
      return <div className="sa-frames">{steps.map((s,i) => { const Icon=sceneIcons[i]; return <div key={s.label} className={i===index?'sa-frame-on':''}><div className={'sa-scene sa-scene-'+i}><Icon strokeWidth={1.6}/></div><small>{s.label}</small><b>{s.word}</b></div> })}</div>
    case 'focus':
    case 'pages':
      return <div className={'sa-focus sa-'+layout+'-style'}><div>{steps.map((s,i) => <small className={i===index?'sa-on':''} key={s.label}>{s.label}</small>)}</div><section><small>{active.label}</small><strong>{active.word}</strong></section></div>
    case 'poster':
    case 'quadrants':
    case 'spread':
    case 'roles':
      return <div className={'sa-grid sa-'+layout}>{tiles}</div>
    case 'reel': {
      const frame=[0,9,19][index]
      return <div className="sa-reel"><div>{Array.from({length:20},(_,i) => <i key={i} className={i===frame?'sa-on':''}>{i+1}</i>)}</div><p>{frame+1}번째 장 <b>{active.word}</b></p></div>
    }
    case 'diamonds':
      return <div className="sa-diamonds">{[0,2].map(start=><div key={start} className="sa-diamond">{steps.slice(start,start+2).map((s,i)=><div key={s.label} className={start+i===index?'sa-on':''}><b>{s.label}</b><small>{s.word}</small></div>)}</div>)}</div>
    case 'lanes':
      return <table className="sa-lanes"><thead><tr><th>역할</th><th>예약 신청</th><th>수령</th></tr></thead><tbody>{steps.map((s,i) => <tr key={s.label} className={(i===index?'sa-on ':'')+(i===2?'sa-backstage':'')}><th>{s.label}</th>{s.word.split(' / ').map(x=><td key={x}>{x}</td>)}</tr>)}</tbody></table>
    case 'handoff':
      return <table className="sa-lanes sa-handoff"><tbody>{steps.map((s,i)=><tr key={s.label}><th>{s.label}</th>{steps.map((other,j)=><td key={other.label} className={i===j&&j===index?'sa-on':''}>{i===j?s.word:i===j-1?'↘':''}</td>)}</tr>)}</tbody></table>
    case 'journey':
      return <div className="sa-journey">{steps.map((s,i)=><div key={s.label}><small>{s.label}</small><div className={'sa-emotion sa-emotion-'+i}><i className={i===index?'sa-on':''}/></div><b className={i===index?'sa-ink':''}>{s.word}</b></div>)}</div>
    case 'rings':
      return <div className="sa-ring-chart"><div className={'sa-ring sa-outer '+(index===2?'sa-ring-on':'')}><span>{steps[2].word}</span><div className={'sa-ring sa-middle '+(index===1?'sa-ring-on':'')}><span>{steps[1].word}</span><div className={'sa-ring sa-inner '+(index===0?'sa-ring-on':'')}><span>{steps[0].word}</span></div></div></div></div>
    case 'radial':
    case 'hub': {
      const center=model.layout==='hub'?'예약 시스템':model.title.includes('수리점')?'자전거 수리':'동네 장터'
      return <div className="sa-hub"><b>{center}</b><div>{steps.map((s,i)=><Tile key={s.label} step={s} on={i===index}/>)}</div></div>
    }
    case 'clusters':
      return <div className="sa-clusters">{steps.map((s,i)=><div key={s.label} className={i===index?'sa-cluster-on':''}><b>{s.label}</b>{s.word.split('·').map(word=><span key={word}>{word}</span>)}</div>)}</div>
    case 'propositions': {
      const [from,to]=active.label.split(' → ')
      return <div className="sa-proposition"><b>{from}</b><span><small>{active.word}</small><i>⟶</i></span><b>{to}</b></div>
    }
    case 'fishbone':
      return <div className="sa-fish"><div className="sa-skeleton">{steps.map((s,i)=><div key={s.label} className={'sa-bone sa-bone-'+i}><Tile step={s} on={i===index}/></div>)}</div><strong>픽업 지연</strong></div>
    case 'stair':
      return <div className="sa-stair">{steps.map((s,i)=><Tile key={s.label} step={s} on={i===index} style={{alignSelf:'center',transform:'translateY('+((i-2)*27)+'%)'}}/>)}</div>
    case 'venn':
      return <div className="sa-venn"><i/><i/>{steps.map((s,i)=><div key={s.label} className={'sa-vennpos-'+i+(i===index?' sa-on':'')}><small>{s.label}</small><b>{s.word}</b></div>)}</div>
    case 'org':
      return <div className="sa-org"><Tile step={steps[0]} on={index===0}/><div>{steps.slice(1).map((s,i)=><Tile key={s.label} step={s} on={i+1===index}/>)}</div></div>
    case 'sequence':
      return <div className="sa-sequence"><header>{['사용자','앱','서버'].map(s=><strong key={s}>{s}</strong>)}</header><div>{steps.map((s,i)=><section key={s.label} className={'sa-message sa-m'+i+(index===i?' sa-line-on':'')}><span>{s.word}</span><i>{i===2?'◀':'▶'}</i></section>)}</div></div>
    case 'cycle':
      return <div className="sa-states">{steps.map((s,i)=><React.Fragment key={s.label}>{i>0 && <span>{steps[i-1].word}<b>→</b></span>}<strong className={i===index?'sa-on':''}>{s.label}</strong></React.Fragment>)}</div>
    case 'tree':
      return <div className="sa-tree">{steps.map((s,i)=><div key={s.label} className={i===index?'sa-tree-on':''}><small>{s.label}</small><section>{s.word.split('·').map(a=><b key={a}>{a}</b>)}</section></div>)}</div>
    case 'loop':
      return <div className="sa-loop">{[0,1,3,2].map(i=><Tile key={i} step={steps[i]} on={i===index}/>)}<i>⟳</i></div>
    case 'scales':
      return <div className="sa-scales">{steps.map((s,i)=><div key={s.label} className={i===index?'sa-scale-on':''}><b>{s.label}</b><span><i style={{left:[93,15,55][i]+'%'}}/></span><small>{s.word}</small></div>)}</div>
    default:
      return null
  }
}

export default function StoryAtlasExamples({ kind, live=false }) {
  const model = examples[kind.replace('story-atlas-', '')]
  if (!model) return null
  return <StoryStudy key={kind} model={model} live={live}/>
}

function StoryStudy({ model, live }) {
  const [index,setIndex]=useState(0)
  const { steps, title }=model
  return <div className={'sa-stage '+(live?'sa-live':'sa-thumb')} aria-hidden={live?undefined:true}>
    <div className="sa-sheet"><div className="sa-title">{title}</div><div className="sa-diagram"><StoryDiagram model={model} index={index}/></div></div>
    {live && <><div className="sa-controls" role="group" aria-label={title+' 살펴보기'}>{steps.map((step,i)=><button type="button" key={step.label} onClick={()=>setIndex(i)} aria-pressed={i===index}>{step.label}</button>)}</div>
    <p className="sa-insight" aria-live="polite">{steps[index].detail}</p></>}
  </div>
}
