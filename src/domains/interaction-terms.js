const mdn = 'https://developer.mozilla.org/en-US/docs/'
const apple = 'https://developer.apple.com/documentation/uikit/'

const entries = [
  {
    id:'ix-hover', name:'호버', en:'Hover',
    description:'클릭하기 전에 마우스 포인터를 요소 위에 올려 놓은 상태.',
    usage:'어떤 카드가 선택 대상인지 색이나 그림자로 알려 줄 수 있어요. 터치 화면에서도 같은 정보에 접근할 방법을 마련하세요.',
    prompt:'상품 카드 위에 포인터를 올리면 테두리와 그림자가 바뀌게 해 줘. 키보드로 초점을 옮겨도 같은 내용을 확인하고, 터치로도 미리볼 수 있게 해 줘.',
    keywords:['호버링','마우스 오버','마우스오버','hovering','mouseover','포인터 올리기',':hover'],
    source:{label:'MDN · :hover',url:mdn+'Web/CSS/:hover'}
  },
  {
    id:'ix-focus', name:'포커스', en:'Focus',
    description:'현재 키보드 입력을 받을 요소가 정해진 상태.',
    usage:'Tab으로 입력칸 사이를 이동할 때 선명한 테두리가 있으면 다음에 어디에 입력할지 알 수 있어요.',
    prompt:'이름과 메모 입력칸을 만들고 Tab으로 차례대로 이동하게 해 줘. 현재 초점이 있는 칸은 뚜렷한 테두리로 표시해 줘.',
    keywords:['초점','포커싱','focus-visible','탭 이동','키보드 입력',':focus'],
    source:{label:'MDN · :focus',url:mdn+'Web/CSS/:focus'}
  },
  {
    id:'ix-active', name:'눌림 상태', en:'Active State',
    description:'버튼 등을 누르기 시작해서 떼기 전까지 잠시 나타나는 작동 상태.',
    usage:'버튼이 살짝 내려가면 클릭이나 터치가 전달됐다는 감각을 줘요. 손을 뗀 뒤에도 남는 토글의 선택 상태와 구분해 설계하세요.',
    prompt:'버튼을 누르는 동안만 표면이 내려가고 그림자가 줄어들게 해 줘. 포인터나 스페이스 키를 떼면 원래 모양으로 돌아오게 해 줘.',
    keywords:['프레스','액티브','누르는 중','pressed','mousedown',':active'],
    source:{label:'MDN · :active',url:mdn+'Web/CSS/:active'}
  },
  {
    id:'ix-drag', name:'드래그 앤 드롭', en:'Drag and Drop',
    description:'항목을 잡아 위치를 옮긴 다음 원하는 대상 위에서 놓는 조작.',
    usage:'할 일 카드를 완료 열로 옮기는 칸반 보드에 잘 맞아요. 드래그가 어려운 사용자를 위해 같은 이동을 실행하는 버튼도 제공하세요.',
    prompt:'할 일 카드를 끌어 완료 열에 놓을 수 있게 해 줘. 열 밖에 놓으면 기존 위치를 유지하고, 이동 버튼으로도 두 열 사이를 오가게 해 줘.',
    keywords:['드래그앤드롭','끌어서 놓기','끌어놓기','드래그','DnD','drop'],
    source:{label:'MDN · HTML Drag and Drop API',url:mdn+'Web/API/HTML_Drag_and_Drop_API'}
  },
  {
    id:'ix-swipe', name:'스와이프', en:'Swipe',
    description:'손가락 등을 화면에 대고 한 방향으로 빠르게 밀어 동작을 일으키는 제스처.',
    usage:'사진을 옆으로 넘길 때 씁니다. 반대 방향으로 세로 스크롤하려는 동작을 가로채지 않도록 이동 방향을 구분하세요.',
    prompt:'카드 표지를 좌우로 밀어서 이전·다음 표지를 볼 수 있게 해 줘. 세로 스크롤은 유지하고 버튼으로도 넘길 수 있게 해 줘.',
    keywords:['스와이핑','쓸어넘기기','밀기','슬라이드','옆으로 넘기기'],
    source:{label:'Apple · UISwipeGestureRecognizer',url:apple+'uiswipegesturerecognizer'}
  },
  {
    id:'ix-long-press', name:'길게 누르기', en:'Long Press',
    description:'화면의 한 지점을 일정 시간 이상 누르고 있는 제스처.',
    usage:'목록에서 여러 항목을 고르는 선택 모드를 열 때 사용할 수 있어요. 누른 시간이 짧거나 손가락이 멀리 움직이면 동작을 취소해 주세요.',
    prompt:'메모를 600ms 동안 길게 누르면 선택 모드를 켜 줘. 일찍 떼거나 손가락이 움직이면 취소하고, 선택 버튼으로도 실행할 수 있게 해 줘.',
    keywords:['롱프레스','꾹 누르기','홀드','길게누르기','press and hold'],
    source:{label:'Apple · UILongPressGestureRecognizer',url:apple+'uilongpressgesturerecognizer'}
  },
  {
    id:'ix-double-click', name:'더블 클릭', en:'Double Click',
    description:'같은 대상을 빠르게 두 번 클릭해 하나의 동작을 실행하는 조작.',
    usage:'파일 목록에서 한 번 클릭으로 선택하고 두 번 클릭으로 열 수 있어요. 터치나 키보드로도 파일을 열 수 있는 명시적인 방법을 함께 제공하세요.',
    prompt:'파일 타일은 한 번 클릭하면 선택되고 더블 클릭하면 열리게 해 줘. Enter 키와 열기 버튼으로도 같은 파일을 열 수 있게 해 줘.',
    keywords:['더블클릭','두 번 클릭','더블탭','dblclick'],
    source:{label:'MDN · dblclick 이벤트',url:mdn+'Web/API/Element/dblclick_event'}
  },
  {
    id:'ix-scroll-snap', name:'스크롤 스냅', en:'Scroll Snap',
    description:'스크롤이 끝날 때 내용이 미리 지정한 정렬 위치에 맞춰 멈추게 하는 방식.',
    usage:'가로로 이어진 안내 페이지가 중간에서 걸치지 않고 한 장씩 보이게 할 때 유용해요.',
    prompt:'가로 안내 카드에 CSS scroll-snap-type과 scroll-snap-align을 적용해 줘. 스크롤을 놓으면 한 장의 시작점에 맞춰지고 페이지 버튼으로도 이동하게 해 줘.',
    keywords:['스크롤스냅','스냅스크롤','스크롤 고정','scroll-snap-type','캐러셀 정렬'],
    source:{label:'MDN · CSS scroll snap',url:mdn+'Web/CSS/CSS_scroll_snap'}
  },
  {
    id:'ix-pinch', name:'핀치 줌', en:'Pinch Zoom',
    description:'화면에 댄 두 손가락 사이 거리를 바꿔 대상을 확대하거나 축소하는 조작.',
    usage:'지도나 도면의 세부를 볼 때 씁니다. 두 손가락 조작이 어려워도 확대와 축소 버튼으로 같은 범위까지 볼 수 있게 만드세요.',
    prompt:'도면 영역 안에서 두 손가락 거리에 비례해 75~200%로 확대·축소해 줘. 현재 배율과 확대·축소 버튼을 표시해 줘.',
    keywords:['핀치줌','핀치 투 줌','두 손가락','확대','축소','줌인','줌아웃'],
    source:{label:'MDN · 핀치 줌 제스처',url:mdn+'Web/API/Pointer_events/Pinch_zoom_gestures'}
  },
  {
    id:'ix-debounce', name:'디바운스', en:'Debounce',
    description:'연속 입력을 한 묶음으로 보고, 마지막 입력 뒤 일정 시간 조용해졌을 때 처리하는 방식.',
    usage:'검색창에서 글자마다 검색하지 않고 잠시 입력을 멈추면 최종 검색어로 한 번 조회하는 데 활용할 수 있어요.',
    prompt:'검색어를 입력한 뒤 500ms 동안 추가 입력이 없을 때만 검색 결과에 반영해 줘. 새 입력이 오면 대기 시간을 다시 시작해 줘.',
    keywords:['디바운싱','디바운스 검색','debouncing','검색 지연','자동완성'],
    source:{label:'MDN · Debounce',url:mdn+'Glossary/Debounce'}
  },
  {
    id:'ix-throttle', name:'스로틀', en:'Throttle',
    description:'이벤트가 연속으로 들어와도 정해진 시간 간격에 맞춰 처리 횟수를 제한하는 방식.',
    usage:'포인터가 움직일 때마다 화면을 갱신하면 처리량이 커질 수 있어요. 예시에서는 첫 이벤트를 처리하고 500ms가 지나야 다음 이벤트를 받습니다.',
    prompt:'포인터 이동을 감지하되 표시할 좌표는 최대 500ms에 한 번 갱신해 줘. 원본 이벤트 수와 처리한 횟수를 나란히 보여 줘.',
    keywords:['스로틀링','쓰로틀','쓰로틀링','throttling','빈도 제한','이벤트 제한'],
    source:{label:'MDN · Throttle',url:mdn+'Glossary/Throttle'}
  },
  {
    id:'ix-transition', name:'트랜지션', en:'Transition',
    description:'하나의 속성값이 다른 값으로 바뀔 때 중간 상태를 일정 시간에 걸쳐 보여 주는 전환.',
    usage:'탭의 선택 표시가 이동하는 방향을 알려 줄 수 있어요. 움직임을 줄이도록 설정한 사용자에게는 즉시 변하는 상태를 제공하세요.',
    prompt:'결제 단계 표시가 다음 위치로 450ms에 걸쳐 이동하게 해 줘. 움직임 줄이기 설정에서는 즉시 바뀌고, 전환을 켰을 때와 껐을 때를 비교하게 해 줘.',
    keywords:['트랜지션 애니메이션','전환 효과','전이','모션','duration'],
    source:{label:'MDN · transition',url:mdn+'Web/CSS/transition'}
  }
]
export const interactionTerms = entries.map(item => ({...item, kind:item.id, category:'인터랙션'}))
