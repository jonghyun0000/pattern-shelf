const codrops = 'https://tympanus.net/codrops/'
const olivier = 'https://blog.olivierlarose.com/tutorials/'
const josh = 'https://www.joshwcomeau.com/'
const css = 'https://css-tricks.com/'
const maxime = 'https://blog.maximeheckel.com/posts/'
const gsap = 'https://gsap.com/docs/v3/'

const references = {
  magnet: ['Manoela Ilic · Magnetic Buttons', codrops+'2020/08/05/magnetic-buttons/'],
  follower: ['Manoela Ilic · Animated Custom Cursor Effects',codrops+'2020/03/24/animated-custom-cursor-effects/'],
  trail: ['Manoela Ilic · Image Trail Effects',codrops+'2019/08/07/image-trail-effects/'],
  tilt: ['Manoela Ilic · Tilt Hover Effects',codrops+'2016/11/23/tilt-hover-effects/'],
  mask: ['Olivier Larose · Mask Cursor Effect',olivier+'mask-cursor-effect'],
  crosshair: ['Manoela Ilic · Crosshair Mouse Cursor',codrops+'2021/05/26/how-to-code-a-crosshair-mouse-cursor-with-distortion-hover-effect/'],
  parallax: ['Olivier Larose · Scroll Parallax',olivier+'parallax-scroll'],
  scroll: ['GSAP · ScrollTrigger',gsap+'Plugins/ScrollTrigger/'],
  stack: ['Olivier Larose · Cards Parallax',olivier+'cards-parallax'],
  horizontal: ['Olivier Larose · Horizontal Scroll',olivier+'horizontal-scroll'],
  gradient: ['Olivier Larose · Text Gradient Opacity on Scroll',olivier+'text-gradient-opacity-on-scroll'],
  easing: ['Josh W. Comeau · CSS Transitions',josh+'animation/css-transitions/'],
  spring: ['Maxime Heckel · The Physics Behind Spring Animations',maxime+'the-physics-behind-spring-animations/'],
  stagger: ['GSAP · Staggers','https://gsap.com/resources/getting-started/Staggers/'],
  keyframe: ['Josh W. Comeau · CSS Keyframe Animations',josh+'animation/keyframe-animations/'],
  yoyo: ['GSAP · Yoyo',gsap+'GSAP/Timeline/yoyo()/'],
  timeline: ['GSAP · Timeline',gsap+'GSAP/Timeline/'],
  path: ['MDN · offset-path','https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/offset-path'],
  pivot: ['Josh W. Comeau · The World of CSS Transforms',josh+'css/transforms/'],
  morph: ['Chris Coyier · How SVG Shape Morphing Works',css+'svg-shape-morphing-works/'],
  stroke: ['Chris Coyier · How SVG Line Animation Works',css+'svg-line-animation-works/'],
  type: ['Geoff Graham · Typewriter Effect',css+'snippets/css/typewriter-effect/'],
  marquee: ['Olivier Larose · Infinite Text Move on Scroll',olivier+'infinite-text-move-on-scroll'],
  pixel: ['Olivier Larose · Pixel Transition',olivier+'pixel-transition'],
  shared: ['Maxime Heckel · Framer Motion Layout Animations',maxime+'framer-motion-layout-animations/'],
  flip: ['David Khourshid · Animating Layouts with FLIP',css+'animating-layouts-with-the-flip-technique/'],
  ripple: ['Bret Cameron · Material Design Button Ripple',css+'how-to-recreate-the-ripple-effect-of-material-design-buttons/']
}

const entries = [
  ['magnetic-button','마그네틱 버튼','Magnetic Button','magnet','포인터가 가까워지면 버튼이 원래 자리에서 포인터 쪽으로 조금 끌려가는 효과.','전시 신청 버튼을 강조할 때 써요. 움직임의 거리와 범위를 제한하면 클릭할 위치를 놓치지 않아요.','신청 버튼에 마그네틱 효과를 넣어 줘. 포인터가 다가올 때만 조금 당겨지고 영역을 벗어나면 중앙에 돌아오게 해 줘. 터치와 키보드로도 신청할 수 있게 해 줘.','자석 버튼|버튼이 마우스를 따라오기|마우스 따라오는 버튼|마우스를 따라오는 버튼|버튼이 마우스를 따라옴|마그네틱 호버|magnetic hover'],
  ['mo-follower','커서 팔로워','Cursor Follower','follower','포인터 위치를 읽어 별도의 장식 요소가 따라오도록 만든 효과.','포트폴리오 표지에서 커서 뒤에 작은 원을 붙여 작품을 살펴보는 위치를 알려 줘요. 장식이 링크 클릭을 가로채지 않게 하세요.','포인터 뒤에 작은 원이 부드럽게 따라오게 해 줘. 기본 커서는 유지하고 원은 클릭을 받지 않도록 해 줘.','마우스 팔로워|마우스를 따라오는 버튼|따라오는 버튼|커서 따라다니기|마우스 추적|커서 추종'],
  ['mo-trail','커서 트레일','Cursor Trail','trail','포인터가 지나간 여러 위치에 자국을 잠시 남겨 이동 경로가 꼬리처럼 보이는 효과.','드로잉 작업의 표지를 꾸밀 때 원의 크기나 투명도를 줄여 지나간 방향을 보여 줘요.','포인터가 움직이면 최근 위치 몇 곳에 점을 남겨 줘. 오래된 점부터 작아지고 영역을 떠나면 지워지게 해 줘.','마우스 꼬리|커서 잔상|마우스 자국|mouse trail'],
  ['mo-tilt','3D 틸트','3D Tilt','tilt','포인터 위치에 따라 평면 카드가 가로축과 세로축 주위로 조금씩 기울어지는 효과.','작품 카드에 입체감을 줄 때 사용해요. 회전 각도를 작게 두면 글을 읽기 쉬워요.','카드 모서리로 포인터를 옮기면 그쪽으로 살짝 기울게 해 줘. 카드 밖으로 나가면 평평하게 돌아오게 해 줘.','틸팅|기울어지는 카드|입체 호버|카드 회전'],
  ['mo-mask','마스크 커서','Mask Cursor','mask','포인터와 함께 움직이는 창을 통해 아래에 숨긴 다른 층의 일부를 보여 주는 기법.','단색 포스터에서 손전등을 비추듯 원 안의 컬러 인쇄만 드러내는 전시 소개에 어울려요.','흑백 포스터 위에 원형 창을 만들고 포인터 주변에서만 원본 색상이 보이게 해 줘.','렌즈 커서|마우스 마스크|손전등 효과|원형 공개'],
  ['mo-crosshair','십자선 커서','Crosshair Cursor','crosshair','포인터의 가로·세로 위치를 교차하는 두 선으로 표시하는 커서 표현.','도면이나 차트 위에서 한 점의 두 축 위치를 함께 가리킬 때 도움이 돼요.','도면 위에 포인터를 올리면 해당 점에서 수평선과 수직선이 교차하게 해 줘. 영역 밖에서는 선을 감춰 줘.','크로스헤어|가이드선 커서|교차선|좌표 커서'],
  ['mo-parallax','패럴랙스 스크롤','Parallax Scrolling','parallax','서로 다른 층을 스크롤에 맞춰 다른 속도로 이동시켜 깊이를 만드는 기법.','여행 소개에서 가까운 언덕이 먼 산보다 많이 움직이게 하면 장면의 앞뒤가 구분돼요.','산과 언덕 두 층을 나누고 아래로 스크롤할수록 가까운 언덕의 이동 거리가 더 길게 해 줘.','시차 스크롤|패럴렉스|배경 레이어|입체 스크롤'],
  ['mo-pin','스크롤 피닝','Scroll Pinning','scroll','정해진 스크롤 구간 동안 한 요소를 화면의 같은 위치에 붙들어 두는 연출.','제품 사진을 고정해 두고 설명만 지나가게 했다가 소개가 끝나면 사진도 함께 보내요.','소개 영역에 들어오면 제품 카드를 가운데 고정해 줘. 다음 두 문단이 지나간 뒤에는 카드도 화면을 벗어나게 해 줘.','핀 고정|스크롤 고정|스크롤 피닝|pinning'],
  ['mo-scrub','스크롤 스크러빙','Scroll Scrubbing','scroll','스크롤 위치를 애니메이션의 재생 위치에 대응시켜 앞뒤로 탐색하는 방식.','제품의 회전 단계를 스크롤로 살필 때 써요. 반대로 올리면 회전도 같은 경로를 되짚어요.','스크롤 구간의 0~100%를 다이얼 한 바퀴에 연결해 줘. 중간에 멈추면 다이얼도 멈추고 위로 올리면 되돌아가게 해 줘.','스크롤 연동 재생|스크롤 타임라인 제어|스크롤로 되감기'],
  ['mo-stack','카드 스태킹','Stacking Cards','stack','스크롤할 때 다음 카드가 이전 카드를 차례로 덮어 더미처럼 쌓이는 구성.','사례 모음에서 한 프로젝트가 다음 프로젝트에 자리를 내주는 장면을 만들 수 있어요.','세 장의 작품 카드를 세로로 넘길 때 다음 카드가 앞 카드를 덮고, 이미 읽은 카드의 가장자리만 살짝 남겨 줘.','카드 쌓기|스택 카드|겹쳐지는 스크롤'],
  ['mo-horizontal','가로 스크롤 연출','Scroll-Linked Horizontal Gallery','horizontal','세로 스크롤의 진행량을 가로 이동으로 바꿔 가로로 늘어선 콘텐츠를 보여 주는 연출.','작품 세 점을 옆으로 둘러본 다음 일반 세로 본문으로 이어지는 전시 페이지에 써요.','갤러리 구간에서는 아래로 스크롤할수록 작품이 왼쪽으로 넘어가고, 마지막 작품 뒤에는 세로 본문을 이어 줘.','수평 스크롤|횡이동 갤러리|세로를 가로로'],
  ['mo-reading','스크롤 텍스트 리빌','Scroll-Linked Text Reveal','gradient','스크롤에 맞춰 글자나 단어를 순서대로 진하게 드러내는 타이포그래피 연출.','짧은 선언문을 읽는 속도에 맞춰 강조할 때 써요. 희미한 상태에서도 내용에 접근할 수 있게 하세요.','문장이 화면에 들어오면 단어별로 색이 짙어지고 위로 올리면 강조 순서도 되돌아가게 해 줘.','단어 강조|텍스트 리빌|스크롤 텍스트 발색'],
  ['mo-easing','이징','Easing','easing','같은 시간과 거리를 움직여도 구간별 속도를 다르게 만드는 진행 곡선.','안내 점 두 개를 나란히 보내면 등속 이동과 처음·끝이 느린 이동의 차이를 쉽게 볼 수 있어요.','같은 거리를 같은 시간에 이동하는 점 두 개를 그려 줘. 하나는 등속, 하나는 출발 때 가속하고 도착 때 감속하는 곡선을 사용해 줘.','가감속|ease-in-out|속도 곡선|타이밍 함수'],
  ['mo-spring','스프링 애니메이션','Spring Animation','spring','목표값으로 끌어당기는 힘과 감쇠를 이용해 튀었다가 가라앉는 움직임을 만드는 방식.','선택 표시가 새 항목으로 움직일 때 목적지를 조금 지나친 뒤 안정되는 느낌을 줄 수 있어요.','선택 표시를 스프링 모델로 이동시켜 줘. 감쇠가 있을 때 목표 지점을 넘은 진동 폭이 점차 줄어드는 과정을 보여 줘.','탄성|용수철|감쇠|스프링 모션'],
  ['mo-stagger','스태거','Stagger','stagger','여러 요소의 애니메이션 시작 시간을 조금씩 어긋나게 배치하는 기법.','카드 세 장이 한꺼번에 튀어나오는 대신 차례로 도착하면 읽을 방향이 생겨요.','세 항목을 왼쪽부터 같은 속도로 들어오게 해 줘. 항목마다 시작 시점만 조금씩 늦춰 줘.','순차 등장|스태거링|시차 등장|순차 애니메이션'],
  ['mo-keyframe','키프레임 애니메이션','Keyframe Animation','keyframe','시간축의 주요 지점에 모양이나 위치를 정해 두고 그 사이의 변화를 이어 주는 기법.','공이 출발하고 정점에 이르렀다가 착지하는 세 순간을 지정해 전체 궤적을 만들 수 있어요.','공의 출발·정점·착지를 각각 0%, 50%, 100% 키프레임으로 지정하고 중간 위치도 확인하게 해 줘.','중간 프레임|@keyframes|애니메이션 단계'],
  ['mo-yoyo','요요 반복','Yoyo Repeat','yoyo','한 번의 움직임을 끝내면 다음 구간에서 반대 방향으로 되감아 왕복하는 반복 방식.','상태 아이콘이 시작점으로 순간 이동하지 않고 같은 길을 되돌아오게 할 때 써요.','탐색 표시가 오른쪽 끝까지 갔다가 같은 경로로 돌아오는 왕복 한 주기를 보여 줘.','왕복 반복|alternate|핑퐁 재생|역방향 반복'],
  ['mo-timeline','애니메이션 타임라인','Animation Timeline','timeline','여러 움직임을 하나의 시간축에 배치해 시작 순서와 겹치는 구간을 조정하는 구조.','표지가 먼저 뜨고 선이 그어지는 도중 제목이 나타나는 연출을 하나의 재생 단위로 묶어요.','표지 등장, 선 그리기, 제목 표시를 시간축에 배치해 줘. 두 번째와 세 번째 동작이 일부 겹치게 하고 각 동작의 진행량을 보여 줘.','시퀀스|애니메이션 시퀀싱|시간축|순서 편집'],
  ['mo-path','모션 패스','Motion Path','path','요소가 직선 대신 미리 정의한 곡선이나 도형의 경로를 따라 이동하도록 하는 기법.','지도에서 점이 정해진 산책길을 따라 출발지에서 도착지로 가는 안내를 만들 수 있어요.','산책길을 부드러운 곡선으로 그리고 작은 표식이 그 위를 벗어나지 않고 끝까지 이동하게 해 줘.','경로 애니메이션|곡선 이동|offset-path'],
  ['mo-pivot','변환 기준점','Transform Origin','pivot','회전이나 확대·축소가 어느 지점을 중심으로 일어나는지 정하는 기준점.','책 표지를 가운데가 아닌 책등을 중심으로 열면 경첩이 달린 것처럼 보여요.','표식으로 회전축을 표시해 줘. 같은 사각 표지 두 개를 중심축과 모서리축에서 동시에 회전시켜 차이를 보여 줘.','회전축|피벗|트랜스폼 오리진|앵커 포인트'],
  ['mo-morph','패스 모핑','Path Morphing','morph','도형 윤곽의 대응 지점을 옮겨 한 형태가 다른 형태로 연속 변하도록 만드는 기법.','삼각 배지가 둥근 배지처럼 변하는 사이를 보여 주면 두 상태가 같은 요소라는 인상을 줘요.','같은 수의 꼭짓점을 가진 두 배지 윤곽 사이를 보간해 줘. 슬라이더로 중간 형태도 확인하게 해 줘.','모핑|도형 변형|SVG morph|형태 보간'],
  ['mo-stroke','선 그리기 애니메이션','Stroke Drawing','stroke','경로 전체 중 보이는 선의 길이를 점차 늘려 손으로 그리는 듯한 과정을 만드는 효과.','경로 안내선을 처음부터 끝까지 따라 그려 시선이 이동할 방향을 알려 줘요.','점선 속성을 이용해 지도 경로가 출발지부터 한 줄로 그려지게 해 줘. 진행 위치에서 멈춰 볼 수 있게 해 줘.','라인 드로잉|선 드로잉|stroke dashoffset|SVG 선'],
  ['mo-type','타이프라이터 효과','Typewriter Effect','type','문자의 표시 범위를 한 글자씩 늘려 타자를 치는 듯 보이게 하는 연출.','짧은 초대 문구가 한 글자씩 쌓이는 도입부에 써요. 보조 기술에는 완성된 문장 전체를 제공하세요.','“함께 보러 갈까요?”를 글자 단위로 보여 줘. 읽는 도구에는 글자마다 알리지 말고 문장 하나로 전달해 줘.','타자기 효과|타이핑 애니메이션|타자치는 글씨'],
  ['mo-marquee','마키','Marquee','marquee','같은 문구나 이미지를 이어 붙여 한 방향으로 끊김 없이 흐르는 띠처럼 보이게 하는 효과.','행사명이나 참여 팀을 소개하는 짧은 띠에 사용하고 이용자가 흐름을 멈출 수 있게 해요.','전시 문구를 반복 배치해 한 묶음 길이만큼 이동한 뒤 이음새가 보이지 않게 이어 줘. 일시정지를 제공해 줘.','무한 롤링|흐르는 글자|전광판|티커'],
  ['mo-pixel','픽셀 전환','Pixel Transition','pixel','화면을 작은 격자 단위로 나눈 뒤 칸을 차례로 바꿔 다음 상태를 드러내는 효과.','작은 타일이 대각선으로 교체되는 앨범 표지 전환에 어울려요.','표지를 격자로 나누고 하나의 색에서 다음 색으로 대각선 방향의 칸부터 교체해 줘.','모자이크 전환|격자 전환|픽셀 트랜지션'],
  ['mo-shared','공유 요소 전환','Shared Element Transition','shared','두 화면이나 배치에서 대응하는 요소가 위치와 크기를 이어받아 이동하는 듯 보이는 전환.','목록의 작은 앨범 표지가 상세 화면의 큰 표지로 옮겨지면 사용자가 무엇을 열었는지 알아볼 수 있어요.','목록 표지와 상세 표지를 같은 대상으로 연결하고 위치와 크기가 자연스럽게 이어지게 해 줘.','공유 레이아웃|공통 요소 전환|layoutId|shared layout'],
  ['mo-flip','FLIP 애니메이션','FLIP Animation','flip','변경 전후 배치를 측정하고 마지막 배치에 역변환을 적용한 뒤 그 변환을 풀어 이동처럼 보이게 하는 기법.','목록을 재정렬할 때 최종 순서를 먼저 반영해도 항목이 원래 위치에서 새 자리로 가는 것처럼 만들 수 있어요.','항목을 재정렬할 때 첫 위치와 마지막 위치를 측정하고 이동량만큼 역변환해 줘. 그 역변환을 0으로 되돌리는 네 단계를 설명해 줘.','First Last Invert Play|재배치 애니메이션|역변환'],
  ['mo-ripple','리플 효과','Ripple Effect','ripple','눌린 곳에서 원이 커졌다가 사라져 어느 지점의 입력을 받았는지 알려 주는 효과.','넓은 버튼에서 포인터로 누른 위치를 중심으로 물결을 만들고 키보드로 실행하면 중앙에서 시작해요.','버튼을 누른 위치에서 반투명한 원이 퍼지게 해 줘. 원은 버튼 경계 안에 머물고 키보드 입력이면 중앙에서 시작해 줘.','물결 효과|파문 효과|클릭 잔물결|터치 피드백']
]

export const motionTerms = entries.map(([id,name,en,reference,description,usage,prompt,aliases])=>{
  const [label,url] = references[reference]
  return {id,kind:id,name,en,category:'모션·포인터',description,usage,prompt,keywords:aliases.split('|'),source:{label,url}}
})
