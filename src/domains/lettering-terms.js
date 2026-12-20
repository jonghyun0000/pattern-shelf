// Anatomy observations refer to the rendered Source Serif 4 specimen.
// The two coordinates locate the feature as percentages of the ink bounds.
const anatomy = [
  ['ascender','어센더','Ascender','b',24,16,'소문자 몸통 위로 솟아오르는 부분입니다.','부제에 b·d·h가 많을 때 위 행의 꼬리와 닿는지 확인하세요.'],
  ['descender','디센더','Descender','p',25,88,'소문자에서 기준선 아래로 내려가는 부분입니다.','하단 자막의 p·q·y가 텍스트 상자 아래에서 잘리는지 점검하세요.'],
  ['apex','글자 꼭대기','Apex','A',50,4,'두 사선이 위쪽에서 만나 이루는 꼭짓점입니다.','영문 제목의 A 위로 장식선을 지날 때 꼭짓점이 붙지 않게 띄우세요.'],
  ['vertex','글자 아래 꼭짓점','Vertex','V',53,96,'두 획이 아래쪽에서 만나 이루는 끝점입니다.','V가 포함된 표지 로고를 밑줄과 겹치지 않게 놓으세요.'],
  ['stem','중심 기둥획','Stem','H',21,37,'글자의 뼈대를 이루는 주된 직선 획입니다.','같은 크기의 제목 서체 두 개에서 H의 세로획 두께를 비교하세요.'],
  ['crossbar','가로지름획','Crossbar','A',49,64,'A나 H처럼 떨어진 두 획을 잇는 가로획입니다.','폭이 좁은 제목에서 가로획 위쪽의 삼각형 공간이 남는지 확인하세요.'],
  ['crossstroke','관통 가로획','Cross Stroke','t',51,26,'주된 획을 가로질러 양쪽으로 뻗는 획입니다.','소문자 t 옆에 세로 구분선을 둘 때 가로획 길이까지 고려하세요.'],
  ['arm','글자의 팔','Arm','E',67,4,'한쪽이 기둥에 붙고 다른 쪽이 열린 가로 또는 사선 획입니다.','대문자 E를 아이콘 옆에 놓을 때 가장 긴 팔을 기준으로 간격을 잡으세요.'],
  ['leg','글자의 다리','Leg','R',74,78,'몸통에서 갈라져 아래로 뻗으며 글자를 받치는 획입니다.','제목의 R과 다음 글자 사이에서 다리 끝이 충돌하는지 보세요.'],
  ['bowl','둥근 몸통획','Bowl','b',89,66,'글자 안쪽의 빈 공간을 둘러싸는 둥근 획입니다.','작은 범례에서 b의 둥근 획과 기둥이 분명하게 구별되는지 보세요.'],
  ['counter','글자 속공간','Counter','O',50,50,'글자 획에 완전히 또는 부분적으로 둘러싸인 빈 곳입니다.','굵은 표지 글자에 윤곽 효과를 더할 때 안쪽 공간이 막히는지 보세요.'],
  ['eye','소문자 e의 눈','Eye','e',52,30,'소문자 e의 가로획 위에 닫혀 있는 속공간입니다.','축소한 영문 각주에서 e의 눈이 뭉개지는지 확인하세요.'],
  ['aperture','글자 개방부','Aperture','c',90,53,'안쪽 공간과 바깥이 이어지는 열린 틈입니다.','프로젝터로 c와 o를 구별해야 한다면 c의 열린 틈이 잘 보이는지 살피세요.'],
  ['shoulder','어깨획','Shoulder','n',66,8,'기둥에서 나와 둥글게 구부러지며 다음 획으로 내려가는 부분입니다.','작은 제목에서 n과 m의 어깨가 붙어 보이지 않게 조절하세요.'],
  ['spine','중심 곡선획','Spine','S',52,51,'S의 위와 아래 곡선을 이어 주는 중심 곡선입니다.','표지의 대문자 S에 무늬를 채울 때 중앙 곡선이 끊겨 보이는지 확인하세요.'],
  ['ear','소문자 g의 귀','Ear','g',91,7,'두 층으로 쓴 g의 윗부분에서 바깥으로 뻗은 작은 획입니다.','단어 끝의 g 옆에 위첨자를 넣을 때 귀와 닿지 않게 배치하세요.'],
  ['link','소문자 g의 연결획','Link','g',16,53,'두 층으로 쓴 g에서 위쪽 몸통과 아래쪽 고리를 잇는 획입니다.','영문 로고를 축소할 때 위아래를 잇는 가는 획이 남는지 확인하세요.'],
  ['loop','소문자 g의 아래 고리','Loop','g',48,97,'두 층으로 쓴 g에서 기준선 아래로 이어지는 고리 모양 획입니다.','g가 들어간 제목의 아래 장식띠를 고리 바깥으로 옮기세요.'],
  ['tittle','소문자 위의 점','Tittle','i',55,9,'i와 j의 세로획 위에 찍히는 독립된 점입니다.','작은 영문 이름표를 투사할 때 점이 기둥과 붙지 않는지 보세요.'],
  ['tail','꼬리획','Tail','Q',70,93,'Q처럼 몸통에서 밖으로 이어져 나오는 마무리 획입니다.','Q로 시작하는 질문 장표에서 꼬리 끝과 다음 문자의 여백을 살피세요.'],
  ['serif','세리프 돌기','Serif','H',5,98,'주요 획의 끝에서 옆으로 뻗는 짧은 마감 획입니다.','대문자 I의 위아래 돌기가 본문에서 어떻게 읽히는지 살피세요.'],
  ['hairline','헤어라인 획','Hairline','A',32,43,'획의 굵기 대비가 있는 서체에서 아주 가늘게 그어진 획입니다.','표지 글자를 축소하거나 빔 프로젝터에 띄웠을 때 가는 사선이 사라지는지 점검하세요.'],
  ['ball','구슬형 획 끝','Ball Terminal','a',13,25,'획 끝이 작은 공처럼 부풀어 둥글게 마감된 형태입니다.','브랜드 제목의 소문자 a에서 둥근 끝이 주는 인상을 비교하세요.'],
  ['terminal','획의 끝맺음','Terminal','c',93,77,'세리프 없이 한 획이 끝나는 부분을 가리킵니다.','c의 아래쪽이 잘린 각도와 광고 이미지의 사선이 어울리는지 보세요.'],
  ['beak','부리형 획 끝','Beak','F',94,14,'가로획 끝에서 짧고 뾰족하게 꺾여 나오는 부분입니다.','대문자 F가 들어간 머리말을 작게 쓸 때 부리 모양이 구별되는지 확인하세요.'],
  ['crotch','획 안쪽 갈림','Crotch','V',52,76,'두 사선이 만나며 안쪽에 만드는 좁은 각입니다.','V 안쪽이 검게 뭉쳐 보일 때 서체 굵기를 낮춰 보세요.'],
  ['joint','획 접합부','Joint','k',37,60,'서로 다른 획이 한곳에 맞닿아 이어지는 자리입니다.','굵은 글자 k에서 기둥과 사선이 만나는 지점의 농도를 확인하세요.'],
  ['hook','갈고리획','Hook','j',29,95,'획이 한쪽으로 휘어 되돌아가는 갈고리 모양 부분입니다.','소문자 j가 행 첫머리에 올 때 왼쪽으로 휜 획이 잘리지 않는지 보세요.'],
]

// Specimen families illustrate the listed design characteristics, not an exclusive taxonomy.
const classes = [
  ['garalde','올드스타일 세리프','Garalde','EB Garamond','Bodoni Moda','필기의 흔적과 완만한 획 굵기 차이, 기둥으로 부드럽게 이어지는 세리프가 특징입니다.','문학 강연의 인용문에 적용하고 둥근 글자의 기울어진 굵기 축을 살펴보세요.'],
  ['transitional','트랜지셔널 세리프','Transitional Serif','Libre Baskerville','EB Garamond','올드스타일에서 모던 스타일로 넘어가며 수직에 가까운 굵기 축과 뚜렷한 획 대비를 갖춘 계열입니다.','연구 발표의 표제에서 대문자 A의 가는 획과 굵은 획을 비교하세요.'],
  ['didone','디돈 서체','Didone','Bodoni Moda','Libre Baskerville','가느다란 세리프와 굵은 기둥이 강하게 대비되고 굵기 축이 수직에 가까운 서체입니다.','패션 제안서의 큰 영문 제목에 쓰고 가는 획이 화면 끝에서도 보이는지 확인하세요.'],
  ['slab','슬랩 세리프','Slab Serif','Roboto Slab','Bodoni Moda','주요 획에 버금갈 만큼 굵고 덩어리진 세리프가 붙는 계열입니다.','스포츠 행사 표지에서 짧은 연도와 표제에 묵직한 받침을 주세요.'],
  ['geometric','기하학적 산세리프','Geometric Sans','Montserrat','Lato','원과 직선 등 단순한 기하 형태를 기초로 설계한 민부리 계열입니다.','기술 발표의 둥근 도형과 제목 속 곡선이 어울리는지 살펴보세요.'],
  ['neogrotesque','네오 그로테스크','Neo-grotesque','Inter','Montserrat','획 굵기 차이가 작고 장식을 절제한 근대 산세리프 계열입니다.','현황판의 항목명과 숫자에 적용하고 화면을 축소해 구별해 보세요.'],
  ['humanist','휴머니스트 산세리프','Humanist Sans','Lato','Inter','손으로 글씨를 쓰는 움직임과 비례가 남아 있는 민부리 계열입니다.','인터뷰 장표의 영문 인용문에 적용하고 획이 꺾이는 곳의 곡선을 보세요.'],
  ['mono','고정폭 서체','Monospaced Typeface','IBM Plex Mono','Lato','영문자와 숫자 등 각 문자가 같은 가로 폭을 차지합니다.','코드나 명령어의 들여쓰기를 일정하게 맞추고 글자 간격을 점검하세요.'],
  ['blackletter','블랙레터','Blackletter','UnifrakturMaguntia','EB Garamond','넓은 펜으로 쓴 듯 꺾인 획과 조밀한 검은 면이 두드러지는 서체 계열입니다.','고전 인쇄사를 다루는 장표의 짧은 표제에 쓰고 읽기 쉬운 해설을 곁들이세요.'],
  ['script','격식체 스크립트','Formal Script','Great Vibes','Caveat','획 굵기 변화와 유려한 연결, 장식적 대문자를 갖춘 필기체 계열입니다.','시상식 표지의 짧은 이름에 쓰고 대문자 장식이 옆 글자를 가리지 않는지 보세요.'],
  ['handwriting','영문 손글씨체','Handwritten Typeface','Caveat','Inter','펜을 직접 움직인 듯 획의 방향과 글자 높낮이가 자연스럽게 달라지는 서체입니다.','워크숍의 포스트잇 메모를 제목과 구분할 때 활용하세요.'],
  ['stencil','스텐실체','Stencil Typeface','Stardos Stencil','Roboto Slab','판을 오려 찍을 때 안쪽 조각이 떨어지지 않도록 획을 끊은 형태를 따릅니다.','물류 포스터에서 상자 번호를 표시할 때 숫자 4의 끊어진 자리를 확인하세요.'],
  ['shade','그림자 장식체','Shaded Typeface','Bungee Shade','Inter','글자 자체에 그림자나 입체 윤곽을 그려 넣은 장식 서체입니다.','축제 표지의 짧은 헤드라인으로 사용하고 배경 무늬를 줄여 윤곽을 살리세요.'],
  ['condensed','장체 서체','Condensed Typeface','Barlow Condensed','Inter','같은 높이에서 글자의 폭이 비교적 좁게 설계된 서체입니다.','긴 영문 표제가 한 줄에 들어가야 할 때 소문자의 내부 공간을 살펴보세요.'],
  ['batang','한글 부리체','Korean Serif','Noto Serif KR','Noto Sans KR','획의 시작이나 끝에 붓글씨에서 온 부리 모양이 드러나는 한글 글꼴입니다.','인터뷰 인용문에 적용하고 가는 가로획과 세로획의 대비를 살펴보세요.'],
  ['dotum','한글 민부리체','Korean Sans Serif','Noto Sans KR','Noto Serif KR','획의 끝에 부리 장식이 없고 대체로 굵기가 고른 한글 글꼴입니다.','회의 자료의 항목명에 적용하고 작은 크기에서도 받침을 구별해 보세요.'],
  ['rounded','한글 둥근 고딕체','Rounded Korean Sans','Jua','Noto Sans KR','민부리 글꼴의 획 끝이나 모서리를 둥글게 다듬은 글꼴입니다.','어린이 대상 안내 자료에서 둥근 말풍선과 글자의 끝맺음을 맞춰 보세요.'],
  ['pen','한글 펜글씨체','Korean Pen Script','Nanum Pen Script','Noto Serif KR','펜으로 빠르게 쓴 한글의 획 연결과 기울기, 자소 비례를 살린 글꼴입니다.','고객이 남긴 한 줄 메모를 장표에 강조할 때 본문과 읽기 속도를 비교하세요.'],
]

const layout = [
  ['word-wrap','어절 단위 줄바꿈','Word-based Line Break','한국어에서 띄어쓰기 경계를 우선해 한 어절이 다음 줄로 통째로 넘어갑니다.','발표 제목에서 전문용어가 중간에 갈라질 때 단어 묶음을 유지하세요.','kl#x7-1-1-line-breaking-rules'],
  ['syllable','음절 단위 줄바꿈','Syllable-based Line Break','한글 한 글자 단위로 줄을 바꿔 긴 어절도 여러 줄에 나눕니다.','폭이 좁은 표 안에서 긴 한글 낱말이 열 바깥으로 삐져나올 때 쓰세요.','kl#x7-1-1-line-breaking-rules'],
  ['line-start','행두 금칙','Line-start Prohibition','닫는 괄호나 쉼표처럼 줄의 첫머리에 두기 어려운 문장부호를 앞글자와 묶습니다.','카드 제목 둘째 줄이 닫는 괄호로 시작하면 그 앞글자까지 함께 넘기세요.','kl#x7-1-2-line-head-restrictions'],
  ['line-end','행말 금칙','Line-end Prohibition','여는 괄호나 여는 따옴표가 앞줄 맨 끝에 홀로 남지 않도록 합니다.','인용문을 두 줄로 나눌 때 여는 따옴표를 인용 첫 글자에 붙이세요.','kl#x7-1-3-line-end-restrictions'],
  ['nonbreak','나눔 금지 공백','Non-breaking Space','글자 사이를 띄우면서도 그 자리에서 줄이 나뉘지 않도록 하는 공백입니다.','숫자와 단위 사이에 U+00A0을 넣어 25 kg이 한 줄에 남게 하세요.','kl#x7-1-4-word-break-restrictions'],
  ['hyphen','하이픈 연결','Hyphenation','긴 단어를 나눠 적을 때 줄 끝의 하이픈으로 다음 줄에 이어짐을 알립니다.','영문 본문이 좁은 칼럼에 들어갈 때 해당 언어의 분철 기준을 확인하세요.','text#hyphenation'],
  ['balanced','제목 균형 줄바꿈','Balanced Wrapping','여러 줄의 길이 차이가 작아지도록 줄바꿈 지점을 고릅니다.','표지 끝줄에 짧은 한 어절만 남으면 앞줄의 일부를 함께 내려 보세요.','text4#text-wrap-style'],
  ['hanging','문장부호 내어달기','Hanging Punctuation','따옴표 등을 본문 정렬선 밖으로 살짝 빼 글자 면이 나란해 보이게 합니다.','짧은 인용문에서 여는 따옴표와 다음 줄 첫 글자의 위치를 비교하세요.','text#hanging-punctuation-property'],
  ['left','왼쪽 정렬','Left Alignment','각 줄의 왼쪽 시작점을 맞추고 오른쪽 끝은 문장 길이에 따라 둡니다.','발표 본문의 길이가 다른 항목에서 시선이 돌아올 시작점을 통일하세요.','text#text-align-property'],
  ['center','가운데 정렬','Centered Alignment','각 줄의 가로 중심을 공통 축에 맞춥니다.','표지 제목과 발표자 이름을 장표 가운데에 놓고 양쪽 여백을 비교하세요.','text#text-align-property'],
  ['right','오른쪽 문단 정렬','Right Alignment','줄 끝이 오른쪽 경계에 나란히 닿고 왼쪽 시작점은 달라집니다.','오른쪽 사진에 붙인 두 줄짜리 캡션의 끝을 사진 모서리와 맞추세요.','text#text-align-property'],
  ['justify','문단 양쪽 맞춤','Justified Alignment','낱말이나 글자 사이의 여백을 조절해 양쪽 경계를 고르게 맞춥니다.','문서형 장표의 본문에 적용하고 낱말 사이에 지나치게 큰 빈틈이 생기는지 보세요.','kl#x7-2-text-alignment-justification'],
  ['last','마지막 줄 정렬','Last-line Alignment','문단의 마지막 줄에 앞줄과 다른 정렬 규칙을 적용합니다.','양쪽 맞춤 문단의 짧은 마지막 줄이 과도하게 벌어지면 시작점에 모으세요.','kl#x7-2-3-5-last-line-of-paragraph-adjustment'],
  ['inset','문단 양끝 들여짜기','Inset Paragraph','문단의 양쪽 경계를 본문 안쪽으로 이동해 가로 폭을 줄입니다.','긴 인용 한 문단만 안으로 들여 본문과 구별하세요.','kl#x7-2-3-3-inward-paragraph-indentation-and-outward-paragraph-indentation'],
  ['space','낱말 간격','Word Spacing','낱말 사이의 공백 너비를 조절하는 조판 요소입니다.','영문 구호의 각 단어를 빠르게 구별할 수 있도록 띄어쓰기 폭을 조절하세요.','text#word-spacing-property'],
  ['vertical','세로짜기','Vertical Writing','글자를 위에서 아래로 읽고 한글의 전통적 세로짜기에서는 다음 줄을 왼쪽으로 이어 갑니다.','전시 소개 장표의 짧은 장 제목을 오른쪽에서 왼쪽으로 두 줄 배치하세요.','wm#block-flow'],
  ['upright','세로쓰기 속 가로짜기','Tate-chu-yoko','세로로 쓰는 본문 속 숫자나 짧은 낱말을 한 글자 정도의 공간 안에 가로로 넣습니다.','세로 제목 속 두 자리 날짜를 한 덩어리로 읽게 하세요.','wm#text-combine-upright'],
  ['orientation','세로 문장 속 영문 방향','Text Orientation','세로짜기에서 영문자를 한 자씩 세우거나 옆으로 돌려 읽는 방향을 정합니다.','세로 표지의 약어를 옆으로 눕힌 버전과 한 자씩 바로 세운 버전으로 비교하세요.','wm#text-orientation'],
  ['ruby','루비 주석','Ruby Annotation','원문 바로 위나 옆에 작은 글씨를 붙여 읽는 법 등의 정보를 보탭니다.','한자 지명 위에 한글 독음을 놓고 본문과 주석이 대응하는지 확인하세요.','ruby#ruby-def'],
  ['emphasis','드러냄표','Emphasis Dots','강조할 글자마다 위나 옆에 작은 점을 붙여 시선을 모읍니다.','흑백으로 배포하는 강연 자료에서 핵심 단어만 점으로 강조하세요.','deco#emphasis-marks'],
  ['underline','밑줄 강조','Underline','글자의 아래를 따라 선을 이어 그어 범위를 표시합니다.','강의 자료의 핵심 구절에 밑줄을 넣고 글자와 간격이 충분한지 보세요.','deco#line-decoration'],
  ['strike','취소선','Line-through','문자 가운데를 지나는 선으로 기존 내용의 삭제나 변경을 표시합니다.','일정 변경을 알릴 때 이전 날짜에 취소선을 긋고 새 날짜를 함께 두세요.','deco#line-decoration'],
  ['widow','과부줄','Widow Line','한 문단의 마지막 줄만 다음 쪽이나 단의 맨 위에 떨어진 상태입니다.','두 장에 걸친 보고서 본문에서 앞줄 하나를 함께 옮겨 뒷장의 문맥을 살리세요.','brk#widows-orphans'],
  ['orphan','고아줄','Orphan Line','한 문단의 첫 줄만 앞쪽이나 앞 단의 맨 아래에 남는 상태입니다.','장표 하단에서 새 문단이 한 줄만 시작하면 그 줄을 다음 장으로 옮기세요.','brk#widows-orphans'],
]

const features = [
  ['onum','올드스타일 숫자','Oldstyle Figures','숫자마다 높이가 다르고 일부가 기준선 아래로 내려갑니다.','문장 중간의 연도가 소문자와 자연스럽게 섞이도록 숫자 높이를 비교하세요.','ko'],
  ['lnum','라이닝 숫자','Lining Figures','대문자처럼 위아래 기준이 일정한 숫자 형태입니다.','큰 실적 수치를 한 줄에 놓고 숫자 윗선이 고르게 정렬되는지 보세요.','ko'],
  ['pnum','비례폭 숫자','Proportional Figures','1과 8처럼 모양이 다른 숫자에 서로 다른 가로 폭을 배정합니다.','큰 제목에 들어간 111의 글자 사이가 멀어 보일 때 비교하세요.','pt'],
  ['zero','빗금 영','Slashed Zero','숫자 0 안에 빗금을 넣어 알파벳 O와 구분하는 숫자 형태입니다.','주문 코드나 기기 번호를 설명할 때 O와 0이 섞인 예시를 비교하세요.','uz'],
  ['frac','사선 분수 조판','Diagonal Fractions','분자와 분모를 작게 조절하고 사선의 양쪽에 다른 높이로 배치합니다.','레시피 설명의 분량을 표시할 때 분수와 본문 높이를 맞추세요.','fj'],
  ['numr','분자용 숫자','Numerators','분수의 위쪽에 들어가도록 작게 다듬어 올려 쓴 숫자입니다.','혼합분수의 위쪽 숫자만 바꿔 본문 숫자와 높이를 비교하세요.','ko'],
  ['dnom','분모용 숫자','Denominators','분수의 아래쪽 자리에 맞춰 크기와 획 굵기를 조정한 숫자입니다.','분수 아래 숫자가 정수보다 작게 보이면서도 읽히는지 확인하세요.','ae'],
  ['sups','위첨자 글리프','Superscript Glyphs','지수나 주석 표시에 맞춰 작게 설계해 본문 위로 올린 문자입니다.','면적 단위 m²에서 2가 본문보다 높이 놓이는지 살펴보세요.','pt'],
  ['subs','아래첨자 글리프','Subscript Glyphs','화학식 등에 쓰기 위해 작게 설계하고 기준선 아래로 내린 문자입니다.','물의 화학식에서 원자 개수를 나타내는 2를 작은 아래첨자로 배치하세요.','pt'],
  ['ordn','서수 접미 문자','Ordinals','순서를 나타내는 숫자 뒤의 문자를 작고 높게 표시하는 기능입니다.','영문 행사 회차에서 숫자 뒤의 서수 접미사만 올려 보세요.','ko'],
  ['case','대문자용 부호 조정','Case-sensitive Forms','대문자와 조합할 때 부호나 숫자 등의 높이와 위치를 조정하는 기능입니다.','영문 약어와 숫자를 크게 놓고 숫자 윗선이 대문자와 맞는지 비교하세요.','ae'],
  ['ss01','스타일 세트','Stylistic Set','한 글꼴에서 관련된 여러 글자를 다른 모양의 묶음으로 교체하는 기능입니다.','다국어 발표에서 서체가 제공하는 키릴 문자 대체 형태를 확인하세요.','pt'],
  ['locl','언어별 자형','Localized Forms','같은 문자에 언어권의 관습에 맞는 글리프를 적용하는 기능입니다.','세르비아어와 러시아어 자료에서 같은 키릴 소문자가 어떻게 달라지는지 살펴보세요.','ko'],
]

const documents = {
  kl:['W3C · 한국어 텍스트 레이아웃 및 타이포그래피','klreq'],
  text:['W3C · CSS Text 3','css-text-3'],
  text4:['W3C · CSS Text 4','css-text-4'],
  deco:['W3C · CSS Text Decoration','css-text-decor-3'],
  wm:['W3C · CSS Writing Modes','css-writing-modes-4'],
  ruby:['W3C · CSS Ruby','css-ruby-1'],
  brk:['W3C · CSS Fragmentation','css-break-3'],
}

function term(group, row, description, usage, source, keywords, prompt) {
  const [key, name, en] = row
  const id = 'lettering-' + key
  return {id, kind:id, category:'PPT 디자인', group, name, en, description, usage, prompt, source, keywords:[...keywords, '타이포그래피', '글꼴', en]}
}
export const letteringTerms = [
  ...anatomy.map(row => {
    const [, name, , glyph, x, y, description, usage] = row
    const source = row[0] === 'counter'
      ? {label:'OERT · Typographic Anatomy',url:'https://www.oert.org/en/typographic-anatomy/'}
      : {label:'Monotype · Typography Terms and Definitions',url:'https://www.monotype.com/resources/expertise/typography-terms-and-definitions'}
    return {...term('글자 구조',row,description,usage,source,[glyph,'글자 해부','획','자형'],
      '영문자 ‘'+glyph+'’의 구조를 설명하는 슬라이드를 만들어 주세요. ‘'+name+'’ 위치를 확대하고 원형과 나란히 보여 주세요. '+usage), glyph, x, y}
  }),
  ...classes.map(row => {
    const [, name, , family, compare, description, usage] = row
    const source = {label:'Google Fonts · '+family,url:'https://fonts.google.com/specimen/'+family.replaceAll(' ','+')}
    return {...term('서체 분류',row,description,usage,source,[family,compare,'폰트',name],
      '‘'+name+'’ 견본으로 '+family+' 서체를 쓰고 '+compare+' 서체와 같은 문구를 비교하는 장표를 만들어 주세요. '+usage), family, compare}
  }),
  ...layout.map(row => {
    const [,name,,description,usage,ref] = row
    const [code,anchor] = ref.split('#')
    const [label,slug] = documents[code]
    return term('한글·문단 조판',row,description,usage,{label,url:'https://www.w3.org/TR/'+slug+'/#'+anchor},['줄 바꿈','문단','편집','한글'],
      '‘'+name+'’의 차이가 드러나는 두 가지 문단 견본을 한 장에 정리해 주세요. '+usage)
  }),
  ...features.map(row => {
    const [tag,name,,description,usage,section] = row
    const source = {label:'Microsoft OpenType · '+tag, url:'https://learn.microsoft.com/en-us/typography/opentype/spec/features_'+section+'#'+(tag === 'ss01' ? 'ssxx' : tag)}
    return term('오픈타입 기능',row,description,usage,source,[tag,'OpenType','Source Serif 4','폰트'],
      '‘'+name+'’ 기능을 지원하는 편집기에서 Source Serif 4의 '+tag+' 설정을 바꾼 견본을 만들고 슬라이드에 배치해 주세요. '+usage)
  }),
]
