import paint from './world/paint.json' with {type:'json'}
import vector from './world/vector.json' with {type:'json'}
import gradient from './world/gradient.json' with {type:'json'}
import glyph from './world/glyph.json' with {type:'json'}
import {effects} from './effects.js'

const colors={빨강:'red 레드',주황:'orange 오렌지',노랑:'yellow 옐로우',연두:'lime 라임',초록:'green 그린 녹색',청록:'teal 민트',하늘:'cyan 스카이',파랑:'blue 블루 파란',보라:'purple 퍼플',자주:'magenta 마젠타',분홍:'pink 핑크',무채색:'gray 회색 그레이'}
function item(type,key,category,group,name,en,description,usage,keywords,label,url,data){
  const id='world-'+type+'-'+key
  return {id,kind:id,category,group,name,en,description,usage,keywords,source:{label,url},world:{type,...data},
    prompt:'웹사이트에 '+name+' 예시를 적용해 줘. '+description+' '+usage+' 모바일과 키보드 사용 시 동작도 설명해 줘.'}
}
const fx=effects.map(f=>item('fx',f.key,'웹 효과',f.group,f.title,'CSS effect · '+f.key,
  f.title+' 효과입니다. '+f.why, f.mode==='pointer'?'마우스로 조작해 보고 터치 화면에는 별도 선택 표시를 제공하세요.':f.mode==='frame'?'재생 시간을 바꾸며 확인하세요. 동작 줄이기 설정에서는 애니메이션을 생략합니다.':'포인터와 키보드 포커스 양쪽에서 반응을 확인하세요.',
  [f.key,f.target,'웹 애니메이션 모션 React CSS',f.css?'키프레임 keyframes':'hover 호버링 마우스',f.mode],f.css?'Animate.css · '+f.key:'MDN · CSS 전환',f.css?'https://animate.style/':'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition',{f}))
const gradients=gradient.map(([name,stops,group])=>item('gradient',stops.map(s=>s.slice(1)).join('-'),'그라디언트',group,name+' 그라디언트','uiGradients · '+name,
  name+'은 '+stops.join(' → ')+' 순서로 이어지는 '+stops.length+'색 배경입니다.','배경의 방향을 바꿔 보세요. 글자가 놓이는 부분마다 대비가 달라질 수 있습니다.',
  [...stops,colors[group],'그라데이션 배경 gradient CSS'], 'uiGradients · 색상 조합','https://github.com/Ghosh/uiGradients/blob/master/gradients.json',{stops}))
const labels=Object.fromEntries('off:끄기 circle:원형 device:기기 square:사각형 arrow:화살표 up:위 down:아래 right:오른쪽 left:왼쪽 plus:추가 minus:삭제 message:메시지 file:파일 heart:하트 check:체크 code:코드 rounded:둥근 star:별 dollar:달러 dashed:점선 map:지도 search:검색 share:공유 bolt:번개 text:텍스트 cancel:취소 cog:설정 pause:일시정지 cash:현금 filter:필터 chart:차트 shopping:쇼핑 box:상자 key:열쇠 clock:시계 arrows:화살표 flame:불꽃 align:정렬 photo:사진 user:사용자 lock:자물쇠 home:홈 layout:레이아웃 calendar:달력 cloud:구름 camera:카메라 shield:방패 eye:눈 table:표 folder:폴더 world:세계 mail:메일 bell:알림 border:테두리 mobile:모바일 flag:깃발 music:음악 location:위치 database:데이터베이스 pencil:연필 settings:설정 cart:장바구니 play:재생 droplet:물방울 pointer:포인터 watch:시계 badge:배지 basket:바구니 pin:핀 sun:해 moon:달 trash:휴지통 download:다운로드 upload:업로드 bookmark:북마크 link:링크 menu:메뉴 phone:전화 send:전송 gift:선물 truck:트럭 package:택배 credit:신용 card:카드 tag:태그 like:좋아요'.split(' ').map(s=>s.split(':')))
const vectors=vector.map(([slug,group,chunk,tags])=>{
  const ko=slug.split('-').map(s=>labels[s]).filter(Boolean)
  return item('vector',slug,'SVG 아이콘',group,slug+' 아이콘','Tabler · '+slug,
    'Tabler의 '+group+' 분류에 있는 '+slug+' 선형 아이콘입니다. 관련 검색어는 '+(tags.slice(0,3).join(', ')||slug)+'입니다.',
    '작은 화면에서 선 굵기를 확인하세요. 버튼에 넣을 때는 버튼에 동작 이름을 붙이고 장식용 SVG는 보조 기술에서 숨기세요.',
    [...ko,...tags.map(String),'벡터 아이콘 SVG',slug],'Tabler · '+slug,'https://tabler.io/icons/icon/'+slug,{slug,chunk})
})
export const paints=paint.map(([name,hex,group,tone])=>item('paint',hex.slice(1),'디자인 색상',group,name+' · '+hex,'Color Name List · '+name,
  name+'의 HEX 값은 '+hex+'입니다. '+tone+' '+group+' 계열로 분류했습니다.','흰색과 검은색 글자의 대비를 비교한 뒤 버튼 배경 또는 강조색으로 사용하세요.',
  [hex,name,tone,colors[group],'팔레트 배색 색깔 컬러 CSS 색상표'],'Color Name List · Best Of','https://github.com/meodai/color-names',{hex}))
const glyphs=glyph.map(([sign,name,en,keys,group])=>{
  const code=Array.from(sign,c=>c.codePointAt(0).toString(16).toUpperCase())
  return item('glyph',code.join('-'),'이모지 확장',group,sign+' '+name,'Emoji · '+en,
    name+' '+sign+'의 유니코드 표기는 U+'+code.join(' U+')+'입니다.','제목이나 알림 문구에 넣어 확인하세요. 운영체제에 따라 모양과 지원 범위가 다릅니다.',
    [...keys,sign,en,'이모티콘 emoji unicode'],'Unicode · 이모지','https://unicode.org/emoji/charts/full-emoji-list.html',{sign,code})
})
export const worldCollections=[fx,gradients,vectors,paints,glyphs]
export const worldIndex=new Map(worldCollections.flat().map(t=>[t.id,t]))
