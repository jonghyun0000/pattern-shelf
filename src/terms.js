import {worldCollections} from './domains/world-terms.js'
import {atlasCollections} from './domains/atlas-terms.js'
import {codebookTerms} from './domains/codebook-terms.js'
import {tableLabTerms} from './domains/tablelab-terms.js'
import {commerceTerms} from './domains/commerce-terms.js'
import {pictTerms} from './domains/pict-terms.js'
import {officeTerms} from './domains/office-terms.js'
import {musicLabTerms} from './domains/musiclab-terms.js'
import {intelligenceTerms} from './domains/intelligence-terms.js'
import { formulaTerms } from './domains/formula-terms.js'
import { studioTerms } from './domains/studio-terms.js'
import { styleLabTerms } from './domains/stylelab-terms.js'
import { specimenTerms } from './domains/specimen-terms.js'
import { paletteTerms } from './domains/palette-terms.js'
import { shortcutTerms } from './domains/shortcut-terms.js'
import { playbookTerms } from './domains/playbook-terms.js'
import { letteringTerms } from './domains/lettering-terms.js'
import { smartTerms } from './domains/smart-terms.js'
import { deckMotionTerms } from './domains/deck-motion-terms.js'
import { chartAtlasTerms } from './domains/chart-atlas-terms.js'
import { storyAtlasTerms } from './domains/story-atlas-terms.js'
import { notationTerms } from './domains/notation-terms.js'
import { shapeTerms } from './domains/shape-terms.js'
import { dataVizTerms } from './domains/data-viz-terms.js'
import { artworkTerms } from './domains/artwork-terms.js'
import { graphicTerms } from './domains/graphic-terms.js'
import { pptToolTerms } from './domains/ppt-tool-terms.js'
import { strategyLabTerms } from './domains/strategy-lab-terms.js'
import { connectionLabTerms } from './domains/connection-lab-terms.js'
import { workflowLabTerms } from './domains/workflow-lab-terms.js'
import { credentialTerms } from './domains/credential-terms.js'
import { integrationTerms } from './domains/integration-terms.js'
import { automationTerms } from './domains/automation-terms.js'
import { slideLayoutTerms } from './domains/slide-layout-terms.js'
import { slideTerms } from './domains/slide-terms.js'
import { reactTerms } from './domains/react-terms.js'
import { apiTerms } from './domains/api-terms.js'
import { gitTerms } from './domains/git-terms.js'
import { productTerms } from './domains/product-terms.js'

import { interactionTerms } from './domains/interaction-terms.js'
import { businessTerms } from './domains/business-terms.js'
import { writingTerms } from './domains/writing-terms.js'
import { accessibilityTerms } from './domains/accessibility-terms.js'

import { motionTerms } from './domains/motion-terms.js'
import { filmTerms } from './domains/film-terms.js'
import { postTerms } from './domains/post-terms.js'
import { blogTerms, typographyTerms } from './domains/publishing-terms.js'

const groupsOf = list => [...new Set(list.map(t => t.group))]
const grouped = list => alternate(groupsOf(list).map(group => list.filter(t => t.group === group)))

export const slideTopics = [
  ['서체 견본', groupsOf(specimenTerms)],
  ['색상 팔레트', groupsOf(paletteTerms)],
  ['PPT 단축키', groupsOf(shortcutTerms)],
  ['기획과 구성', ['메시지·구성', '스토리 구성', '장표 유형', '설명 도식']],
  ['SmartArt 도식', ['목록 배치', '단계와 흐름', '순환과 방사', '계층과 조직', '관계와 비교']],
  ['발표 애니메이션', ['슬라이드 전환', '개체 애니메이션', '강조 효과', '이동 경로', '재생 타이밍']],
  ['글자와 서체', ['글자 구조', '서체 분류', '한글·문단 조판', '오픈타입 기능']],
  ['기획 워크숍', ['참여형 워크숍', '팀 운영·회고', '전략·사업 기획', '제품·서비스 설계']],
  ['차트와 지도', ['차트 선택', '데이터 표현', '지도 읽기', '지도 투영', '확률 분포', '수치 표현']],
  ['편집과 시각 효과', ['배치·간격', '편집·지각', '배색 설계', '색·서식', '레이어 혼합', '그라디언트·패턴', '벡터 선·채움', '이미지 효과']],
  ['도형과 기호', ['도형·프레임', '화살표·설명선', '배너·시각 기호', '업무 표기법', '구조·데이터 표기', '동작·상호작용 표기']],
  ['제작과 발표', ['제작·편집', '실행 단추', '발표·전달']]
]
export const slideGroups = slideTopics.flatMap(([, groups]) => groups)
export const slideTopicByGroup = new Map(slideTopics.flatMap(([topic, groups]) =>
  groups.map(group => [group, topic])
))
export function matchesSlideGroup(term, selected) {
  return selected === '전체' || term.group === selected || slideTopicByGroup.get(term.group) === selected
}
export const uiCategories = ['입력 요소', '내비게이션', '피드백', '레이아웃·콘텐츠']
const choose = (terms, category) => terms.filter(term => term.category === category)
const priorCollections = [
  intelligenceTerms, pictTerms, choose(codebookTerms, 'JavaScript'), choose(codebookTerms, 'Python'),
  choose(tableLabTerms, 'SQL'), choose(tableLabTerms, '데이터 분석'), choose(commerceTerms, '디지털 마케팅'),
  choose(commerceTerms, '이커머스'), officeTerms, musicLabTerms,
]
const additions = [...worldCollections, ...atlasCollections, ...priorCollections]
export const newFields = additions.map(list => list[0].category)
export const fields = ['UI 디자인', 'PPT 디자인', ...newFields, '엑셀·시트', '디자인 기법', '영상·음향 효과', 'API 키·인증', 'API 연동', '업무 자동화', '인터랙션', '모션·포인터', '영상 촬영', '영상 편집', '색보정', '오디오', '블로그·출판', '타이포그래피', '경영·마케팅', '사업계획서·문서', 'React', 'API·데이터', 'Git·배포', '기획·분석', '웹 접근성']
export const categories = [...uiCategories, ...fields.slice(1)]
export const fieldOf = term => uiCategories.includes(term.category) ? 'UI 디자인' : term.category

export const latest = '새로 추가'
export const previous = '1차 모음'
export const third = '3차 모음'
export const second = '2차 모음'
const previousGroups = [
  ['서체 견본', specimenTerms], ['색상 팔레트', paletteTerms], ['PPT 단축키', shortcutTerms],
  ['엑셀·시트', formulaTerms], ['디자인 기법', styleLabTerms], ['영상·음향 효과', studioTerms],
]
const newShelves = additions.map(grouped)
export const latestTerms = alternate(worldCollections.map(grouped))
const thirdTerms = alternate(atlasCollections.map(grouped))
const secondTerms = alternate(priorCollections.map(grouped))
const previousTerms = alternate(previousGroups.map(([, list]) => grouped(list)))
export const editions = new Map([[latest, latestTerms], [third, thirdTerms], [second, secondTerms], [previous, previousTerms]])
const labels = new Map([
  [latest, new Map(latestTerms.map(term => [term.id, term.category]))],
  [third, new Map(thirdTerms.map(term => [term.id, term.category]))],
  [second, new Map(secondTerms.map(term => [term.id, term.category]))],
  [previous, new Map(previousGroups.flatMap(([group, list]) => list.map(term=>[term.id,group])))],
])
export const fieldGroups = new Map([
  [latest, worldCollections.map(list=>list[0].category)],
  [third, atlasCollections.map(list=>list[0].category)],
  [second, priorCollections.map(list=>list[0].category)],
  [previous, previousGroups.map(([group]) => group)],
  ...additions.map(list => [list[0].category, groupsOf(list)]),
  ['PPT 디자인', slideGroups],
  ['엑셀·시트', groupsOf(formulaTerms)],
  ['디자인 기법', groupsOf(styleLabTerms)],
  ['영상·음향 효과', groupsOf(studioTerms)],
])
export const groupOf = (field, term) => labels.has(field) ? labels.get(field).get(term.id) : term.group
export function matchesFilter(term, field, group) {
  if (editions.has(field)) {
    const label = groupOf(field, term)
    return Boolean(label) && (group === '전체' || group === label)
  }
  if (field !== '전체' && field !== fieldOf(term)) return false
  if (field === 'PPT 디자인') return matchesSlideGroup(term, group)
  return group === '전체' || group === (field === 'UI 디자인' ? term.category : term.group)
}

const entries = [
  {
    id: 'toggle',
    name: '토글 스위치',
    en: 'Toggle Switch',
    category: '입력 요소',
    description: '설정 하나를 켜거나 끄고 변경을 바로 적용하는 스위치.',
    usage: '알림 수신이나 다크 모드를 설정할 때 씁니다. 스위치 옆에 어떤 설정이 바뀌는지 적으면 두 상태를 쉽게 구분할 수 있어요.',
    prompt: '설정 화면에 ‘이메일 알림’ 토글을 만들어 줘. 스위치를 누르거나 스페이스 키를 누르면 켜짐과 꺼짐이 바뀌고 바로 저장되게 해 줘.',
    keywords: ['토글', '스위치', '온오프', '켜기', '끄기', '설정', 'on/off', 'switch'],
  },
  {
    id: 'modal',
    name: '모달',
    en: 'Modal Dialog',
    category: '레이아웃·콘텐츠',
    description: '현재 화면 위에 떠서 한 가지 작업에 집중하게 하는 대화상자.',
    usage: '삭제처럼 결과를 되돌리기 어려운 작업에서 의사를 다시 확인할 때 씁니다. 결정할 내용을 짧게 설명하고 각 버튼에 실제 동작을 적어 주세요.',
    prompt: '프로젝트 삭제 버튼을 누르면 이름을 포함한 확인 모달을 열어 줘. 처음에는 ‘취소’에 초점을 두고, Esc로 닫으면 원래 버튼으로 초점을 돌려줘.',
    keywords: ['다이얼로그', '다이얼로그 박스', '대화상자', '확인창', '팝업', '오버레이', 'dialog'],
  },
  {
    id: 'toast',
    name: '토스트',
    en: 'Toast',
    category: '피드백',
    description: '작업 결과를 잠깐 알려 준 뒤 스스로 사라지는 메시지.',
    usage: '링크 복사나 저장 완료처럼 사용자가 지금 하던 일을 계속해도 되는 소식에 어울립니다. 꼭 읽고 해결해야 할 오류는 화면에도 남겨 두세요.',
    prompt: '공유 링크를 복사하면 화면 하단에 “링크를 복사했어요” 토스트를 띄워 줘. 키보드 초점은 그대로 두고, 3초 뒤 메시지가 사라지게 해 줘.',
    keywords: ['토스트 메시지', '잠깐 알림', '성공 메시지', '알림', 'notification'],
  },
  {
    id: 'tabs',
    name: '탭',
    en: 'Tabs',
    category: '내비게이션',
    description: '같은 공간에서 관련된 여러 내용 중 하나를 골라 보는 메뉴.',
    usage: '상품 상세의 설명, 리뷰, 문의처럼 같은 대상에 관한 정보를 나눠 보여 줄 때 씁니다. 선택한 탭을 밑줄이나 배경으로 표시해 주세요.',
    prompt: '상품 화면에 ‘설명’, ‘리뷰’, ‘문의’ 탭을 만들어 줘. 같은 자리에서 선택한 내용만 보여 주고 좌우 방향키로도 탭을 바꿀 수 있게 해 줘.',
    keywords: ['탭 메뉴', '탭 바', '탭바', '메뉴 전환', 'tablist', 'tab'],
  },
  {
    id: 'accordion',
    name: '아코디언',
    en: 'Accordion',
    category: '레이아웃·콘텐츠',
    description: '제목을 눌러 각 항목의 내용을 펼치거나 접는 목록.',
    usage: '자주 묻는 질문처럼 제목만 훑고 필요한 답부터 읽는 화면에 어울립니다. 비교해서 읽어야 한다면 여러 항목을 동시에 펼칠 수 있게 하세요.',
    prompt: '배송 안내를 아코디언으로 만들어 줘. 질문을 누르면 바로 아래에 답이 펼쳐지고, 같은 질문을 다시 누르면 접히게 해 줘. 여러 답을 동시에 열어 둘 수 있게 해 줘.',
    keywords: ['접기', '펼치기', 'FAQ', '자주 묻는 질문', '접이식 목록', 'disclosure'],
  },
  {
    id: 'tooltip',
    name: '툴팁',
    en: 'Tooltip',
    category: '피드백',
    description: '아이콘이나 버튼에 포인터 또는 키보드 초점을 두면 보이는 짧은 설명.',
    usage: '도구 모음에서 아이콘의 기능이나 단축키를 짧게 알려 줄 때 씁니다. 작성에 꼭 필요한 지침은 입력칸 옆에도 표시해 주세요.',
    prompt: '서식 도구 모음의 굵게 버튼에 “굵게 (Ctrl+B)” 툴팁을 붙여 줘. 마우스를 올리거나 키보드로 초점을 두면 보이고, Esc를 누르면 닫히게 해 줘.',
    keywords: ['도움말', '말풍선', '호버', '마우스 오버', '힌트', 'hover', 'hint'],
  },
  {
    id: 'dropdown',
    name: '드롭다운',
    en: 'Dropdown',
    category: '입력 요소',
    description: '버튼을 누르면 아래로 목록이 열려 옵션을 고를 수 있는 요소.',
    usage: '상품 정렬 방식처럼 선택지는 여럿이고 화면 공간은 적을 때 씁니다. 메뉴를 닫은 뒤에도 현재 선택한 값을 확인할 수 있어야 해요.',
    prompt: '상품 목록 위에 ‘최신순’, ‘낮은 가격순’, ‘높은 가격순’ 정렬 드롭다운을 만들어 줘. 선택한 값을 버튼에 남기고 그 순서대로 목록을 정렬해 줘.',
    keywords: ['드랍다운', '선택 목록', '셀렉트', '풀다운', 'select', '정렬'],
  },
  {
    id: 'breadcrumb',
    name: '브레드크럼',
    en: 'Breadcrumb',
    category: '내비게이션',
    description: '현재 페이지가 속한 상위 경로를 순서대로 보여 주는 탐색 요소.',
    usage: '문서나 상품 카테고리처럼 깊이가 있는 구조에서 상위 페이지로 이동할 때 씁니다. 경로 맨 끝에 현재 페이지를 표시해 주세요.',
    prompt: '문서 제목 위에 ‘문서 / 시작하기 / 설치’ 브레드크럼을 넣어 줘. 앞의 두 항목은 해당 상위 페이지로 연결하고 마지막 항목을 현재 위치로 표시해 줘.',
    keywords: ['브레드크럼브', '브레드크럼즈', '경로', '위치 표시', '빵부스러기', 'breadcrumbs'],
  },
  {
    id: 'pagination',
    name: '페이지네이션',
    en: 'Pagination',
    category: '내비게이션',
    description: '긴 목록을 페이지 단위로 나누고 원하는 페이지로 이동하는 기능.',
    usage: '게시판이나 검색 결과에서 앞서 본 항목을 같은 페이지에서 다시 찾을 때 유용합니다. 검색어나 정렬을 바꾸면 첫 페이지부터 보여 주세요.',
    prompt: '게시글을 한 페이지에 10개씩 보여 줘. 목록 아래에 페이지 번호와 이전·다음 버튼을 놓고, 첫 페이지에서는 이전 버튼을 비활성화해 줘.',
    keywords: ['페이징', '페이지 이동', '쪽 번호', '페이지 번호', 'paging'],
  },
  {
    id: 'stepper',
    name: '스테퍼',
    en: 'Stepper',
    category: '내비게이션',
    description: '여러 단계로 나뉜 절차에서 완료한 단계와 현재 위치를 보여 주는 표시기.',
    usage: '예약이나 결제처럼 정해진 순서가 있는 작업에 씁니다. 숫자와 함께 각 단계에서 할 일을 짧게 적으면 남은 과정을 짐작할 수 있어요.',
    prompt: '결제 화면 상단에 ‘배송지 → 결제 수단 → 주문 확인’ 스테퍼를 넣어 줘. 완료한 단계는 체크로, 현재 단계는 굵은 글씨와 강조색으로 표시해 줘.',
    keywords: ['단계', '단계 표시기', '진행 단계', '단계별 폼', 'wizard', 'steps'],
  },
  {
    id: 'radio',
    name: '라디오 버튼',
    en: 'Radio Button',
    category: '입력 요소',
    description: '서로 배타적인 선택지 중 정확히 하나를 고르는 버튼.',
    usage: '배송 방식처럼 여러 옵션을 한눈에 비교한 뒤 하나만 선택해야 할 때 씁니다. 선택지마다 충분히 넓은 라벨 영역을 두세요.',
    prompt: '배송 방식에 ‘일반 배송’과 ‘새벽 배송’ 라디오 버튼을 넣어 줘. 일반 배송을 기본으로 선택하고, 다른 항목의 이름을 눌러도 선택이 바뀌게 해 줘.',
    keywords: ['단일 선택', '택일', '선택 버튼', '라디오 그룹', 'radio group'],
  },
  {
    id: 'checkbox',
    name: '체크박스',
    en: 'Checkbox',
    category: '입력 요소',
    description: '각 항목을 독립적으로 선택하거나 해제하는 입력칸.',
    usage: '여러 관심사를 고르거나 약관 동의 여부를 표시할 때 씁니다. 필수와 선택 항목을 라벨에서 구분해 주세요.',
    prompt: '관심 주제에 ‘디자인’, ‘프론트엔드’, ‘데이터’ 체크박스를 만들어 줘. 여러 개를 함께 고를 수 있게 하고, 선택한 항목 수를 목록 아래에 표시해 줘.',
    keywords: ['다중 선택', '복수 선택', '체크 상자', '체크 박스', '동의', 'check box'],
  },
  {
    id: 'slider',
    name: '슬라이더',
    en: 'Slider',
    category: '입력 요소',
    description: '트랙 위의 손잡이를 움직여 범위 안에서 값을 정하는 입력 요소.',
    usage: '음량이나 밝기처럼 크기를 조금씩 바꿔 가며 결과를 확인하는 설정에 어울립니다. 손잡이 옆에 현재 값과 단위를 표시해 주세요.',
    prompt: '플레이어에 0에서 100까지 조절하는 음량 슬라이더를 넣어 줘. 조절한 값이 즉시 반영되고 키보드 방향키로도 1씩 바뀌게 해 줘.',
    keywords: ['범위 입력', '레인지', '드래그', '음량', '핸들', 'range'],
  },
  {
    id: 'progress',
    name: '프로그레스 바',
    en: 'Progress Bar',
    category: '피드백',
    description: '전체 작업 중 어느 정도를 마쳤는지 길이로 보여 주는 막대.',
    usage: '전송한 파일 크기처럼 완료 비율을 계산할 수 있을 때 씁니다. 막대와 숫자를 함께 보여 주면 진행 정도를 정확히 알 수 있어요.',
    prompt: '파일 업로드 중 전송한 바이트를 전체 바이트로 나눠 프로그레스 바에 반영해 줘. 막대 옆에 퍼센트를 표시하고 완료 시 “업로드 완료”를 보여 줘.',
    keywords: ['진행률', '진행바', '진척도', '업로드', '퍼센트', 'progressbar'],
  },
  {
    id: 'skeleton',
    name: '스켈레톤',
    en: 'Skeleton Screen',
    category: '피드백',
    description: '내용을 불러오는 동안 최종 화면의 윤곽을 먼저 보여 주는 자리 표시.',
    usage: '사진과 글이 있는 피드를 불러올 때 레이아웃을 먼저 잡아 둡니다. 실제 콘텐츠와 비슷한 크기로 만들어 화면이 갑자기 밀리지 않게 하세요.',
    prompt: '피드를 불러오는 동안 프로필 원형과 제목·본문 줄 모양의 스켈레톤 세 개를 보여 줘. 응답이 도착하면 같은 위치에 게시글을 표시해 줘.',
    keywords: ['로딩 화면', '뼈대', '자리 표시자', '플레이스홀더', 'skeleton loader', 'shimmer'],
  },
  {
    id: 'badge',
    name: '배지',
    en: 'Badge',
    category: '피드백',
    description: '항목 옆에 붙어 상태나 개수를 짧게 전하는 작은 표시.',
    usage: '받은 편지함의 읽지 않은 수나 새 상품의 상태를 표시할 때 씁니다. 상태를 색으로만 표시하면 의미를 구분하기 어려워요.',
    prompt: '받은 편지함 옆에 읽지 않은 메시지 수를 배지로 표시해 줘. 0개일 때는 숨기고, 100개 이상이면 “99+”로 표시해 줘.',
    keywords: ['뱃지', '알림 수', '카운터', '상태 라벨', '라벨', 'count'],
  },
  {
    id: 'carousel',
    name: '캐러셀',
    en: 'Carousel',
    category: '레이아웃·콘텐츠',
    description: '같은 영역 안에서 이미지나 카드를 옆으로 넘겨 보는 구성.',
    usage: '상품 사진처럼 관련된 자료를 차례로 둘러볼 때 씁니다. 손가락으로 넘기는 동작과 버튼을 함께 제공하면 조작 방법을 선택할 수 있어요.',
    prompt: '상품 사진 세 장을 캐러셀로 보여 줘. 자동 재생은 끄고, 이전·다음 버튼과 모바일 스와이프로 넘기게 해 줘. 현재 사진 번호도 표시해 줘.',
    keywords: ['카루셀', '캐러슬', '이미지 슬라이드', '슬라이드쇼', '스와이프', 'slideshow'],
  },
  {
    id: 'card',
    name: '카드',
    en: 'Card',
    category: '레이아웃·콘텐츠',
    description: '한 대상의 이미지, 제목, 설명을 하나의 묶음으로 보여 주는 영역.',
    usage: '상품이나 글을 훑어보면서 어떤 상세 화면을 열지 고를 때 씁니다. 카드마다 정보 순서를 맞춰 두면 여러 항목을 비교하기 쉬워요.',
    prompt: '프로젝트 목록을 카드로 만들어 줘. 각 카드에 썸네일, 프로젝트명, 한 줄 설명을 이 순서로 넣고 제목을 누르면 상세 화면으로 이동하게 해 줘.',
    keywords: ['카드 뷰', '카드 레이아웃', '목록', '썸네일', '미리보기', 'card view'],
  },
  {
    id: 'hero',
    name: '히어로 섹션',
    en: 'Hero Section',
    category: '레이아웃·콘텐츠',
    description: '페이지 첫머리에서 핵심 메시지와 주요 행동을 크게 제시하는 영역.',
    usage: '서비스 소개 첫 화면에서 누구를 위한 서비스인지 설명하고 다음 행동을 안내할 때 씁니다. 제목과 버튼만 읽어도 할 일을 알 수 있게 해 주세요.',
    prompt: '랜딩 페이지 첫 화면을 히어로 섹션으로 만들어 줘. 왼쪽에 서비스 제목과 “무료로 시작하기” 버튼을, 오른쪽에 앱 미리보기를 넣고 모바일에서는 세로로 배치해 줘.',
    keywords: ['히어로', '헤더 배너', '메인 배너', '첫 화면', '랜딩', 'hero banner'],
  },
  {
    id: 'drawer',
    name: '드로어',
    en: 'Drawer',
    category: '내비게이션',
    description: '화면 가장자리에서 밀려 들어와 메뉴나 도구를 보여 주는 패널.',
    usage: '작은 화면에서 메뉴 목록이나 필터를 필요할 때만 펼쳐 볼 때 씁니다. 패널을 열었던 버튼과 닫는 버튼을 모두 찾기 쉽게 두세요.',
    prompt: '모바일 메뉴 버튼을 누르면 왼쪽에서 내비게이션 드로어가 열리게 해 줘. 메뉴 항목을 선택하거나 닫기 버튼을 누르면 패널을 닫아 줘.',
    keywords: ['서랍', '사이드 메뉴', '슬라이드 패널', '햄버거 메뉴', '오프캔버스', 'side panel'],
  },
  {
    id: 'search',
    name: '검색창',
    en: 'Search Field',
    category: '입력 요소',
    description: '찾고 싶은 항목의 이름이나 키워드를 입력하는 공간.',
    usage: '용어나 문서가 많은 화면에서 원하는 항목을 바로 찾을 때 씁니다. 검색 범위를 알려 주고 검색어를 한 번에 지울 방법을 제공해 주세요.',
    prompt: '용어 목록 위에 검색창을 넣어 줘. 입력할 때마다 한글 이름과 영문 이름을 모두 검색하고, 지우기 버튼을 누르면 전체 목록을 다시 보여 줘.',
    keywords: ['검색', '검색 필드', '검색 바', '검색어', '인풋', 'search bar', 'search box'],
  },
  {
    id: 'avatar',
    name: '아바타',
    en: 'Avatar',
    category: '레이아웃·콘텐츠',
    description: '사진이나 이니셜로 사용자나 팀을 식별하게 하는 작은 이미지.',
    usage: '댓글의 작성자나 문서 공동 편집자를 표시할 때 씁니다. 사진이 없어도 이름 첫 글자나 기본 이미지로 누구의 자리인지 보여 주세요.',
    prompt: '댓글 작성자 이름 왼쪽에 원형 아바타를 붙여 줘. 프로필 사진이 없거나 로딩에 실패하면 같은 크기의 원 안에 이름 첫 글자를 표시해 줘.',
    keywords: ['프로필', '프로필 사진', '이니셜', '사용자 이미지', 'profile picture'],
  },
  {
    id: 'empty',
    name: '빈 상태',
    en: 'Empty State',
    category: '피드백',
    description: '표시할 데이터가 없을 때 그 이유와 다음 행동을 안내하는 화면.',
    usage: '첫 방문으로 저장한 글이 없을 때와 검색 결과가 없을 때는 필요한 행동이 다릅니다. 상황에 맞게 첫 글 작성이나 검색어 변경을 제안해 주세요.',
    prompt: '저장한 용어가 없으면 “아직 저장한 용어가 없어요”라는 빈 상태를 보여 줘. 바로 아래에 “용어 둘러보기” 버튼을 놓아 전체 목록으로 이동하게 해 줘.',
    keywords: ['엠프티 스테이트', '빈 화면', '결과 없음', '데이터 없음', '제로 스테이트', 'zero state'],
  },
  {
    id: 'spinner',
    name: '로딩 스피너',
    en: 'Loading Spinner',
    category: '피드백',
    description: '완료 시점을 알기 어려운 작업이 진행 중임을 회전으로 나타내는 표시.',
    usage: '요청을 보냈지만 응답까지 걸리는 시간을 모를 때 씁니다. 비어 있는 화면에서 계속 돌기만 하면 상황을 알기 어려우니 작업 내용과 오류 안내도 함께 준비하세요.',
    prompt: '폼을 제출하면 버튼에 작은 스피너와 “저장 중”을 표시하고 중복 제출을 막아 줘. 응답이 오면 스피너를 지우고 성공 여부를 알려 줘.',
    keywords: ['로딩', '대기', '회전', '인디케이터', '빙글빙글', 'loader', 'loading indicator'],
  },
]

const uiTerms = entries.map(entry => ({ ...entry, kind: entry.id }))
function alternate(collections) {
  const longest = Math.max(...collections.map(items => items.length))
  return Array.from({length: longest}, (_, index) =>
    collections.flatMap(items => items[index] ? [items[index]] : [])
  ).flat()
}
const allSlides = [...slideTerms, ...slideLayoutTerms, ...chartAtlasTerms, ...storyAtlasTerms, ...pptToolTerms, ...graphicTerms, ...artworkTerms, ...notationTerms, ...shapeTerms, ...dataVizTerms, ...smartTerms, ...deckMotionTerms, ...letteringTerms, ...playbookTerms, ...specimenTerms, ...paletteTerms, ...shortcutTerms]
const slides = alternate(slideGroups.map(group => allSlides.filter(term => term.group === group)))
const shelves = [
  slides, ...newShelves, grouped(formulaTerms), grouped(styleLabTerms), grouped(studioTerms),
  credentialTerms, alternate([integrationTerms, connectionLabTerms]), alternate([automationTerms, workflowLabTerms]),
  motionTerms, filmTerms.filter(t => t.category === '영상 촬영'), filmTerms.filter(t => t.category === '영상 편집'),
  postTerms.filter(t => t.category === '색보정'), postTerms.filter(t => t.category === '오디오'),
  blogTerms, typographyTerms, interactionTerms, alternate([businessTerms, strategyLabTerms]), writingTerms, uiTerms,
  reactTerms, apiTerms, gitTerms, productTerms, accessibilityTerms
]
export const terms = alternate(shelves)
