const learn = 'https://learn.microsoft.com/en-us/office/vba/api/powerpoint.'
const support = 'https://support.microsoft.com/en-us/powerpoint/'
const refs = {
  slides: ['Microsoft · PpEntryEffect', learn + 'ppentryeffect'],
  effects: ['Microsoft · MsoAnimEffect', learn + 'msoanimeffect'],
  basics: ['Microsoft · 웹용 PowerPoint 애니메이션', support + 'animation-effects-available-in-powerpoint-for-the-web'],
  route: ['Microsoft · 이동 경로 편집', support + 'add-a-motion-path-animation-effect'],
  speed: ['Microsoft · 애니메이션 시작과 속도', support + 'set-the-start-time-and-speed-of-an-animation-effect'],
  multi: ['Microsoft · 한 개체에 효과 여러 개 적용', support + 'apply-multiple-animation-effects-to-one-object'],
  after: ['Microsoft · AnimationSettings.AfterEffect', learn + 'animationsettings.aftereffect'],
  accel: ['Microsoft · Timing.Accelerate', learn + 'timing.accelerate'],
  decel: ['Microsoft · Timing.Decelerate', learn + 'timing.decelerate'],
  words: ['Microsoft · AnimationSettings.TextUnitEffect', learn + 'animationsettings.textuniteffect'],
  levels: ['Microsoft · AnimationSettings.TextLevelEffect', learn + 'animationsettings.textleveleffect'],
  chart: ['Microsoft · PpChartUnitEffect', learn + 'ppchartuniteffect'],
  timer: ['Microsoft · 발표 화면 타이머', support + 'create-an-on-screen-timer'],
}

// Each example has a concrete use case. The last field overrides the group's default reference.
const slides = [
  ['push','밀어내기 전환','Push Transition','새 장이 들어오는 거리만큼 앞장이 같은 방향으로 밀려 나갑니다.','분기별 성과를 시간순으로 넘길 때 두 장의 기준선을 같은 높이에 놓으세요.'],
  ['cover','덮기 전환','Cover Transition','고정된 앞장 위로 다음 장이 미끄러져 들어옵니다.','전체 시장 지도 위에 한 지역의 상세 보고를 펼치듯 올려 보세요.'],
  ['uncover','벗기기 전환','Uncover Transition','앞장만 밖으로 움직여 뒤에 있던 장을 드러냅니다.','퀴즈의 질문지를 걷어 내고 아래의 풀이를 보여 줄 때 사용하세요.'],
  ['black','검정 경유 전환','Cut Through Black','두 장 사이에 짧게 검은 화면을 끼워 넣습니다.','발표자가 교대하는 시점에 잠시 화면을 비워 앞 주제의 끝을 알리세요.'],
  ['split','갈라지는 전환','Split Transition','가운데 경계를 기준으로 좌우 또는 상하 두 영역이 동시에 열립니다.','제품을 공개하는 순간에 맞춰 새 장의 중심에서 바깥으로 열리게 하세요.'],
  ['blind','블라인드 전환','Blinds Transition','같은 폭의 여러 띠가 한꺼번에 열리며 다음 장을 드러냅니다.','건축 입면을 단계별로 비교할 때 창호 방향에 맞춰 띠 방향을 정하세요.'],
  ['comb','빗살 전환','Comb Transition','서로 이웃한 띠가 반대 방향에서 들어와 화면을 맞춥니다.','서로 다른 두 작업 흐름이 합쳐지는 장에서 결합의 느낌을 표현하세요.'],
  ['checker','바둑판 전환','Checkerboard Transition','격자의 엇갈린 칸들이 순서대로 차오르며 장면을 교체합니다.','여러 조각으로 만든 모자이크 결과를 공개할 때 칸의 배열을 강조하세요.'],
  ['strips','대각선 띠 전환','Strips Transition','한 모서리에서 반대편으로 계단 모양의 띠가 퍼집니다.','좌측 상단에서 우측 하단으로 읽는 공정도에서 읽기 시작점을 안내하세요.'],
  ['random','무작위 막대 전환','Random Bars Transition','여러 막대 영역이 일정하지 않은 순서로 바뀌며 다음 장을 만듭니다.','신호 복원 과정을 설명할 때 흩어진 정보가 모이는 순간을 보여 주세요.'],
  ['wheel','바퀴살 전환','Wheel Transition','중심에서 여러 개의 부채꼴이 동시에 회전하며 뒷장을 채웁니다.','시계나 주기표를 소개할 때 회전 중심을 도식의 중심에 맞추세요.'],
  ['wedge','쐐기 전환','Wedge Transition','중심의 한 축에서 양쪽으로 각도가 벌어지며 부채꼴이 열립니다.','레이더 관측 범위를 소개할 때 벌어지는 각도에 맞춰 설명하세요.'],
  ['cube','정육면체 전환','Cube Transition','맞닿은 두 장을 정육면체의 인접한 면처럼 돌려 바꿉니다.','제품의 정면도와 측면도를 연속으로 소개할 때 회전 방향을 맞추세요.'],
  ['doors','문 열기 전환','Doors Transition','앞장이 두 문짝으로 나뉘어 양쪽 가장자리의 축을 중심으로 열립니다.','공간을 소개하는 자료에서 입구 사진이 열리며 실내 사진이 드러나게 하세요.'],
  ['window','창문 전환','Window Transition','장면을 창짝처럼 나누고 두 면을 기울이며 다음 장으로 바꿉니다.','두 가지 관점을 비교한 뒤 결론 장을 펼칠 때 가운데가 정확히 맞물리게 하세요.'],
  ['flip','뒤집기 전환','Flip Transition','한 장의 앞면을 돌려 반대쪽 면에 있는 내용을 보여 줍니다.','학습용 카드의 앞면에 용어를, 뒷면에 해설을 두고 직접 뒤집어 보세요.'],
  ['gallery','갤러리 전환','Gallery Transition','비스듬히 놓인 여러 장이 전시 패널처럼 옆으로 이동하며 중심 장이 바뀝니다.','포트폴리오에서 작품별 여백을 통일하고 가운데 작품이 정면을 보게 하세요.'],
  ['switch','자리 교환 전환','Switch Transition','겹쳐 있는 두 장이 옆으로 벌어지고 앞뒤 순서를 바꾼 뒤 다시 모입니다.','서로 다른 서비스 시안을 번갈아 앞에 놓고 차이를 설명하세요.'],
  ['flythrough','통과 확대 전환','Fly Through Transition','앞장이 시야 바깥으로 확대되는 동안 뒷장이 안쪽에서 커집니다.','도시 전경에서 건물 내부 설명으로 넘어갈 때 시선의 목표를 중앙에 놓으세요.'],
  ['honey','벌집 전환','Honeycomb Transition','육각형으로 나뉜 영역이 차례대로 교체되면서 새 장이 완성됩니다.','세포나 모듈의 집합을 다루는 발표에서 구조의 반복을 강조하세요.'],
  ['shred','파쇄 전환','Shred Transition','앞장이 여러 개의 가느다란 조각으로 흩어져 사라집니다.','폐기한 초안에서 개선안으로 이동할 때 문서가 조각나는 모습을 보여 주세요.'],
  ['vortex','소용돌이 전환','Vortex Transition','장면의 여러 조각이 중심을 향해 휘돌며 다음 장을 드러냅니다.','여러 아이디어가 하나로 수렴하는 워크숍 구역의 마지막 장에 활용하세요.'],
]

const objects = [
  ['appear','즉시 나타내기','Appear Entrance','지정한 시점에 개체가 이동 없이 바로 보입니다.','퀴즈 정답을 공개할 때 중간 상태가 보이지 않게 나타내세요.','basics'],
  ['fade','페이드 인','Fade In Entrance','위치와 크기를 유지한 채 투명한 개체가 점차 또렷해집니다.','사진 출처처럼 보조적인 내용을 본문이 나온 뒤에 부드럽게 더하세요.','basics'],
  ['fly','날아오기','Fly In Entrance','화면 밖에서 출발해 지정한 자리까지 날아옵니다.','바깥에서 유입되는 데이터를 설명할 때 데이터가 들어오는 쪽을 맞추세요.','basics'],
  ['peek','빼꼼 나타내기','Peek In Entrance','개체가 자기 자리의 경계 안쪽으로 미끄러지며 일부부터 보입니다.','작은 수치 표찰을 차트 옆에 넣을 때 이웃 막대 위를 가로지르지 않게 하세요.','basics'],
  ['zoom','개체 확대 등장','Zoom Entrance','작은 크기에서 시작한 개체가 제자리에서 커지며 보입니다.','요약 장에서 가장 중요한 수치 하나만 확대해 보여 주세요.','basics'],
  ['growturn','커지며 돌기','Grow and Turn','작은 개체가 돌면서 커져 최종 각도에 도달합니다.','인증 마크가 최종 자리에 찍히는 느낌을 만들 때 크기와 회전을 함께 조절하세요.','basics'],
  ['bounce','통통 튀며 등장','Bounce Entrance','목표점 주변을 몇 차례 튀다가 멈춥니다.','놀이형 퀴즈의 점수 표찰에 적용하고 튀는 동안 주변 글자가 가려지지 않게 하세요.'],
  ['swivel','세로축 회전 등장','Swivel Entrance','개체가 세로축을 중심으로 돌아 얇은 옆면에서 정면으로 바뀝니다.','신분증이나 회원 카드의 앞면이 드러날 때 사용하세요.'],
  ['boomerang','부메랑 등장','Boomerang Entrance','개체가 휘어진 궤적을 따라 방향을 틀며 제자리로 돌아옵니다.','되돌아오는 반품이나 회수 절차를 설명할 때 회전 반경을 확보하세요.'],
  ['rise','솟아올라 안착','Rise Up Entrance','아래에서 올라온 개체가 목표를 살짝 지나쳤다가 내려와 멈춥니다.','신규 가입자 수를 공개할 때 최종 숫자가 멈춘 다음 값을 읽어 주세요.','basics'],
  ['stretch','늘어나며 등장','Stretch Entrance','한쪽 변을 기준으로 개체가 길게 늘어나 본래 크기가 됩니다.','기준선에서 자라는 목표 막대를 그리려면 막대 하단을 고정하세요.','basics'],
  ['expand','가운데서 펼치기','Expand Entrance','가운데를 고정하고 양쪽으로 폭이 늘어납니다.','한 줄짜리 소제목 띠를 가운데 정렬한 채 좌우로 펼쳐 보세요.','basics'],
  ['credits','엔딩 크레디트','Credits Animation','여러 줄의 내용이 아래에서 올라와 위로 화면을 빠져나갑니다.','발표 끝의 공동 작업자 명단을 읽기 충분한 속도로 올리세요.'],
  ['lightspeed','광속 진입','Light Speed Entrance','기울어진 개체가 빠르게 들어와 자세를 바로잡고 멈춥니다.','배송 속도 개선을 보여 줄 때 빠른 진입 뒤 최종 수치가 똑바로 읽히게 하세요.'],
  ['exit','즉시 사라지기','Disappear Exit','보이던 개체가 지정 시점에 한 번에 사라집니다.','문제지 위의 가림막을 순간적으로 없애 정답을 공개하세요.','basics'],
  ['flyout','화면 밖으로 날아가기','Fly Out Exit','이미 보이는 개체를 슬라이드 영역 밖으로 내보냅니다.','처리가 끝난 주문을 작업 대기열에서 내보내는 과정을 보여 주세요.','basics'],
]

const emphasis = [
  ['spin','개체 제자리 회전','Spin Emphasis','보이는 개체가 중심을 유지한 채 설정한 각도만큼 회전합니다.','방향 표지판이 가리키는 쪽을 바꿀 때 회전 각도를 먼저 정하세요.','basics'],
  ['grow','확대·축소 강조','Grow/Shrink Emphasis','이미 놓인 개체의 크기를 바꿔 주변과의 비중을 조절합니다.','여러 수치 중 발표자가 설명하는 값의 면적만 키워 보세요.','basics'],
  ['teeter','기우뚱 강조','Teeter Emphasis','제자리에서 좌우로 짧게 기울었다 원래 각도로 돌아옵니다.','균형이 흔들리는 상황을 설명할 때 경고 표지를 한 번만 흔드세요.'],
  ['fill','채우기 색 변경 효과','Fill Color Animation','도형 안쪽 면의 색만 시간에 따라 바뀝니다.','진행표에서 완료한 단계의 배경색을 상태 변경과 함께 바꿔 주세요.'],
  ['line','선 색 변경 효과','Line Color Animation','개체의 안쪽 면을 유지하고 테두리 색만 바꿉니다.','배경색에 이미 의미가 있는 표에서 선택한 셀의 테두리만 강조하세요.'],
  ['fontcolor','글자 색 변경 효과','Font Color Animation','텍스트 전체가 원래 색에서 지정한 새 색으로 넘어갑니다.','문장 속 핵심 숫자를 읽는 시점에 맞춰 글자 색을 전환하세요.'],
  ['fontsize','글자 크기 변경 효과','Font Size Animation','문자 크기가 변하는 동안 텍스트 상자의 바깥 크기는 유지됩니다.','같은 규격의 성과 카드 중 현재 설명하는 숫자의 글자만 키우세요.'],
  ['font','글꼴 전환 효과','Change Font Animation','텍스트 내용은 유지한 채 다른 서체로 바꾸는 효과입니다.','브랜드 리뉴얼에서 같은 단어에 적용한 두 서체를 비교하세요.'],
  ['style','글꼴 스타일 변경 효과','Change Font Style Animation','글자에 기울임이나 굵게 같은 서식을 적용해 표시를 바꿉니다.','인용 문구를 소개할 때 원문 단어가 기울어지는 시점을 맞추세요.'],
  ['underline','브러시 밑줄','Brush on Underline','획이 진행되며 단어 아래에 밑줄이 그어집니다.','약관에서 꼭 확인할 날짜만 발표자가 읽어 가는 순서로 표시하세요.'],
  ['brush','브러시 색 칠하기','Brush on Color','붓이 지나가듯 한쪽 끝부터 다른 색으로 바뀝니다.','짧은 캠페인 문구 위로 브랜드 색이 지나가게 하세요.'],
  ['colorwave','글자 색 물결','Color Wave Animation','색이 바뀌는 구간이 글자 사이를 이동하며 지나간 글자는 본래 색으로 돌아갑니다.','한 단어 안에서 시선이 읽기 방향으로 흐르도록 강조 구간을 좁히세요.'],
  ['wave','글자 물결 강조','Wave Emphasis','글자들이 차례대로 위아래로 움직여 파동을 전달합니다.','발표 도입에서 관객의 인사말이나 응원 문구에 한 번만 파동을 주세요.'],
  ['desaturate','채도 제거 강조','Desaturate Animation','개체에서 색이 빠지며 회색조로 변합니다.','이미 설명한 선택지를 회색으로 낮춰 남은 선택지에 시선을 모으세요.'],
  ['transparent','반투명 강조 효과','Transparency Animation','이미 보이는 개체의 불투명도가 변해 뒤쪽 내용이 비칩니다.','제품 덮개를 반투명하게 바꿔 내부 부품의 위치를 보여 주세요.'],
  ['growcolor','색을 입히며 확대','Grow with Color','크기를 키우는 동시에 색이 바뀌어 한 요소의 상태 변화를 강조합니다.','우승 항목을 발표할 때 이름표 크기와 면 색을 한 번에 바꾸세요.'],
]

const routes = [
  ['arc','원호 이동 경로','Arc Motion Path','두 지점을 한 번 휘는 호로 연결해 가로질러 갑니다.','두 거점 사이의 항공 이동을 표시할 때 정점이 지명과 겹치지 않게 하세요.'],
  ['turn','직각 회전 경로','Turn Motion Path','한 방향으로 가다가 직각으로 한 번 꺾여 목적지에 도착합니다.','창고 피킹 동선을 그릴 때 통로 교차점에 꺾이는 지점을 두세요.','route'],
  ['circle','원형 궤도 경로','Circle Motion Path','중심점과 일정한 거리를 두고 한 바퀴 돌아 출발점에 도착합니다.','중앙 기준점 주위를 도는 관측 위성의 움직임을 보여 주세요.'],
  ['eight','8자 이동 경로','Figure Eight Motion Path','두 고리가 한 점에서 교차하는 8자 궤적을 따릅니다.','두 팀이 공통 허브를 번갈아 방문하는 순환을 보여 주세요.'],
  ['sine','사인파 이동 경로','Sine Wave Motion Path','한 방향으로 나아가면서 주기적으로 위아래를 오갑니다.','진동하는 신호를 설명할 때 같은 간격으로 반복되는 파형을 따라가게 하세요.'],
  ['decay','감쇠파 이동 경로','Decaying Wave Path','앞으로 나아가면서 위아래의 흔들림 폭이 점차 작아집니다.','진동이 가라앉는 완충 과정에서 처음과 끝의 진폭을 비교하세요.'],
  ['zigzag','지그재그 이동 경로','Zigzag Motion Path','일정한 방향으로 전진하면서 날카롭게 방향을 번갈아 바꿉니다.','장애물을 피해 움직이는 로봇의 모의 주행 경로에 활용하세요.'],
  ['stairs','계단식 이동 경로','Stairs Motion Path','수평 구간과 수직 구간이 번갈아 이어지는 계단선을 따릅니다.','단계마다 머문 뒤 한 수준씩 이동하는 숙련 과정을 보여 주세요.'],
  ['curve','S자 이동 경로','S Curve Motion Path','서로 반대쪽으로 휘는 곡선이 이어져 진행 방향이 부드럽게 바뀝니다.','두 모퉁이를 지나 합류하는 도로의 차량 흐름을 보여 주세요.'],
  ['spring','용수철 이동 경로','Spring Motion Path','고리를 여러 번 그리면서 중심축을 따라 전진합니다.','나선형 장치에서 물체가 회전과 전진을 함께 하는 모습을 평면으로 보여 주세요.'],
  ['spiral','나선 이동 경로','Spiral Motion Path','중심 주위를 돌면서 회전 반경이 점차 달라집니다.','외곽의 자료가 한 중심으로 모이는 구조를 설명할 때 안쪽으로 감기게 하세요.'],
  ['loop','한 바퀴 고리 경로','Loop de Loop Path','전진하던 개체가 도중에 한 번 고리를 그린 뒤 다시 나아갑니다.','작업 흐름 도중 한 차례 재검토를 거치는 지점을 고리로 짚어 주세요.'],
  ['heartbeat','심박 파형 경로','Heartbeat Motion Path','평평한 구간과 급격한 오르내림이 섞인 심박 모양의 선을 따릅니다.','짧은 활동이 집중되는 순간을 소개할 때 도식화한 파형임을 표시하세요.'],
  ['bounces','바닥 반동 경로','Bounce Motion Path','가로로 이동하며 바닥에 닿았다 다시 떠오르는 호를 반복합니다.','공이 여러 번 튀는 장면에서 착지 지점의 간격을 비교하세요.'],
  ['star','별 윤곽 이동 경로','Five-Point Star Path','다섯 꼭짓점과 안쪽 모서리를 오가며 별의 외곽을 한 바퀴 돕니다.','시상 발표에서 수상 표지의 외곽을 따라 작은 빛이 이동하게 하세요.'],
  ['heart','하트 윤곽 이동 경로','Heart Motion Path','두 개의 둥근 곡선을 거쳐 아래쪽 꼭짓점에서 만나는 경로입니다.','기부 캠페인에서 참여자의 표식이 하트 테두리를 완주하게 하세요.'],
  ['reverse','이동 경로 방향 반전','Reverse Path Direction','그려 둔 경로의 시작점과 끝점을 서로 바꿉니다.','배송과 회수를 같은 곡선으로 보여 주려면 회수 장에서 경로를 뒤집으세요.','route'],
  ['free','사용자 지정 이동 경로','Custom Motion Path','직선과 곡선을 직접 그려 슬라이드 내용에 맞춘 길을 만듭니다.','전시 평면도의 실제 관람 순서에 맞춰 굽은 구간과 직선 구간을 연결하세요.','route'],
]

const timing = [
  ['together','이전 효과와 함께','Start With Previous','직전에 등록한 효과와 시작 시점을 맞춥니다.','한 쌍의 비교 수치는 같은 순간에 들어오게 설정하세요.'],
  ['after','이전 효과 다음에','Start After Previous','직전 효과의 재생이 끝난 뒤 다음 효과가 시작합니다.','문제 제시가 끝난 직후 해답이 자동으로 이어지게 설정하세요.'],
  ['delay','애니메이션 지연 시간','Animation Start Delay','설정한 시작 시점부터 정해진 시간만큼 기다린 뒤 재생합니다.','두 동작을 함께 시작으로 묶고 두 번째 동작에만 0.5초 지연을 주세요.'],
  ['duration','애니메이션 재생 시간','Animation Duration','효과가 처음부터 끝까지 진행되는 데 걸리는 시간입니다.','같은 거리를 이동하는 두 개체를 각각 1초와 2초로 설정해 속도를 비교하세요.'],
  ['repeat','애니메이션 반복 횟수','Animation Repeat Count','한 효과의 재생을 지정한 횟수만큼 다시 시작합니다.','반복 작업을 소개할 때 이동을 세 번만 실행하고 마지막 위치에 멈추세요.'],
  ['rewind','재생 후 되감기','Rewind When Done Playing','한 번의 재생을 마치면 개체가 원래 위치와 상태로 즉시 돌아갑니다.','예시 포인터가 설명을 마치면 출발 지점으로 바로 돌아가게 하세요.'],
  ['accel','애니메이션 가속 구간','Timing Acceleration','느리게 출발해 목표 속도까지 빨라지는 구간을 정합니다.','정지하던 차량이 출발하는 순간을 일정 속도의 점과 나란히 비교하세요.','accel'],
  ['decel','애니메이션 감속 구간','Timing Deceleration','목적지에 가까워지면서 점차 속도를 줄이는 구간을 정합니다.','화살표가 결과 값에 도달하기 전부터 속도를 낮춰 도착 위치를 강조하세요.','decel'],
  ['combo','개체에 여러 효과 적용','Multiple Animation Effects','하나의 개체에 서로 다른 동작을 두 개 이상 등록합니다.','상자가 먼저 이동한 다음 제자리에서 회전하도록 애니메이션 추가 명령을 쓰세요.','multi'],
  ['dim','애니메이션 후 흐리게','Dim After Animation','다음 내용을 강조할 때 앞에서 설명한 대상을 옅은 색으로 남깁니다.','이전 항목은 회색으로 두고 현재 설명하는 항목의 대비를 높이세요.','after'],
  ['hide','애니메이션 후 숨기기','Hide After Animation','동작이 끝난 개체를 숨겨 다음 내용이 들어갈 자리를 비웁니다.','첫 단계 표식이 도착하면 숨기고 다음 단계의 표식만 보이게 하세요.','after'],
  ['paragraph','단락별 등장','Animate by Paragraph','한 텍스트 상자의 문단들이 각각 따로 나타납니다.','발표자의 설명에 맞춰 세 가지 실행 과제를 한 줄씩 공개하세요.','levels'],
  ['word','단어별 등장','Animate by Word','문장을 단어 단위로 나눠 순차적으로 보여 줍니다.','핵심 문구를 읽는 호흡에 맞춰 세 단어가 차례로 나타나게 하세요.','words'],
  ['series','차트 계열별 재생','Animate Chart by Series','하나의 데이터 계열에 속한 항목들을 동시에 나타냅니다.','세 지역의 작년 값을 먼저 모두 보여 주고 올해 값이 이어서 나오게 하세요.','chart'],
  ['category','차트 범주별 재생','Animate Chart by Category','같은 범주에 속한 여러 계열을 묶어 한 번에 보여 줍니다.','지역별로 비교할 때 한 지역의 작년·올해 막대를 한 쌍씩 나타내세요.','chart'],
  ['timer','화면 카운트다운','On-Screen Countdown','여러 개체의 등장과 퇴장 시간을 맞춰 남은 시간을 순서대로 알립니다.','짧은 퀴즈에 3초 동안 3·2·1이 바뀐 뒤 종료 문구가 나오는 타이머를 넣으세요.','timer'],
]

const families = [
  ['slide', '슬라이드 전환', slides, 'slides'],
  ['object', '개체 애니메이션', objects, 'effects'],
  ['emphasis', '강조 효과', emphasis, 'effects'],
  ['path', '이동 경로', routes, 'effects'],
  ['timing', '재생 타이밍', timing, 'speed'],
]

export const deckMotionTerms = families.flatMap(([family, group, rows, ref]) =>
  rows.map(([key, name, en, description, usage, override]) => {
    const id = 'deck-motion-' + family + '-' + key
    const [label, url] = refs[override || ref]
    return {
      id, kind: id, name, en, category: 'PPT 디자인', group, description, usage,
      keywords: [group, '파워포인트', '애니메이션', '발표 효과', en],
      prompt: '발표 자료에 ‘' + name + '’ 효과를 적용해 주세요. ' + usage + ' 효과를 시작할 시점과 재생 시간도 알려 주세요.',
      source: {label, url},
    }
  })
)
