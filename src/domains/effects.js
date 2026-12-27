import animations from './world/animate.json' with {type:'json'}

export const sites = [
  ['쇼핑몰','신제품을 만나보세요','장바구니 담기','shop','구매 유도','#c94e38','신상품'],
  ['포트폴리오','나의 프로젝트','작업 더 보기','folio','작품 강조','#6149bf','대표 작업'],
  ['서비스·SaaS','팀의 하루를 간단하게','무료로 시작','app','가입 유도','#335eea','업무 보드'],
  ['브랜드·기업','오래가는 가치를 만듭니다','문의하기','brand','신뢰 전달','#146657','회사 소개'],
  ['블로그·매거진','오늘 읽고 싶은 이야기','글 읽기','blog','읽기 집중','#896338','추천 글'],
  ['교육·강의','오늘의 수업을 시작해요','수강 신청','learn','가입 유도','#18669a','추천 강의'],
  ['행사·캠페인','우리의 여름이 시작된다','참여하기','event','시선 집중','#db415f','행사 일정'],
  ['대시보드','이번 주 주요 지표','보고서 확인','dash','상태 안내','#09776e','성과 요약'],
]
export const goals=['구매 유도','가입 유도','작품 강조','신뢰 전달','읽기 집중','시선 집중','상태 안내']
export const moods=['깔끔한','고급스러운','경쾌한','미래적인','차분한']
const targets=['버튼','카드','제목']
const custom = [
// key, name, target, sites, goals, moods, benefit, base, active, interaction
['magnet','자석처럼 따라오는 버튼',0,'folio event brand','125','23','포인터가 가까워지면 버튼이 살짝 따라와 클릭할 위치를 알려 줍니다.','', 'transform:translate(var(--dx,5px),var(--dy,-3px))','pointer'],
['tilt','마우스 입체 기울기',1,'folio shop event','025','13','포인터의 움직임에 맞춰 기울기가 달라져 이미지에 깊이감을 더합니다.','', 'transform:perspective(600px) rotateX(var(--ry,6deg)) rotateY(var(--rx,9deg))','pointer'],
['spot','포인터 조명',1,'folio brand app','235','13','포인터를 따라 빛이 이동해 작품의 세부 영역으로 시선을 유도합니다.','', 'background-image:radial-gradient(circle at var(--x,30%) var(--y,25%),#fff7,transparent 55%)','pointer'],
['lift','그림자와 함께 떠오르기',1,'shop learn blog','024','04','카드가 살짝 올라와 여러 항목 중 선택할 대상을 구분합니다.','', 'transform:translateY(-5px);box-shadow:0 13px 24px #14162530'],
['zoom','카드 안쪽 확대',1,'shop folio blog','024','12','프레임은 유지한 채 내부 이미지에만 초점을 맞춥니다.','overflow:hidden','transform:scale(1.09)','inner'],
['halo','버튼 바깥 후광',0,'app event shop','015','23','버튼 바깥에 빛을 더해 주변 링크와 주요 행동을 구분합니다.','', 'box-shadow:0 0 0 5px color-mix(in srgb,var(--accent) 22%,transparent),0 6px 24px var(--accent)'],
['push','실물 키 누르기',0,'shop learn event','016','02','눌렀을 때 그림자가 짧아져 입력에 반응했음을 알립니다.','box-shadow:0 4px #161921','transform:translateY(3px);box-shadow:0 1px #161921','press'],
['underline','제목 밑줄 펼치기',2,'blog brand learn','234','014','글자 아래에 선을 펼쳐 읽을 제목을 자연스럽게 강조합니다.','background:linear-gradient(var(--accent),var(--accent)) left bottom/0 2px no-repeat','background-size:100% 2px'],
['marker','형광펜 칠하기',2,'blog learn event','245','02','제목 아랫부분만 얇게 칠해 글자를 가리지 않고 핵심을 표시합니다.','background:linear-gradient(color-mix(in srgb,var(--accent) 23%,transparent) 0 0) left bottom/0 35% no-repeat','background-size:100% 35%'],
['ring','선택 테두리',1,'dash shop app','036','04','카드 위치를 고정한 채 테두리를 더해 선택한 대상을 구분합니다.','outline:2px solid transparent;outline-offset:3px','outline-color:var(--accent)','still'],
['ink','버튼 명도 강조',0,'brand shop app learn','013','014','색의 밝기만 바꿔 동작 가능한 버튼을 표시합니다.','','filter:brightness(.88)','still'],
['edge','왼쪽 강조선',1,'dash blog learn','346','04','목록의 현재 항목을 세로선으로 표시해 다시 찾기 쉽게 합니다.','','box-shadow:inset 5px 0 var(--accent)','still'],
['tab','제목 아래 점선',2,'blog dash brand','346','04','밑줄 모양을 바꿔 제목에 연결된 링크를 구분합니다.','','text-decoration:underline dotted;text-underline-offset:.18em','still'],
['focus','이중 포커스 링',0,'dash app learn','136','03','안쪽과 바깥쪽 두 겹의 선이 밝고 어두운 면에서 버튼 경계를 보여 줍니다.','','box-shadow:0 0 0 2px white,0 0 0 4px #182230','still'],
['glide','빛줄기 스윕',0,'shop event folio','015','13','가느다란 반사광이 한 번 지나가 주요 행동을 강조합니다.','background-image:linear-gradient(110deg,transparent 42%,#ffffff59,transparent 58%);background-size:300% 100%;background-position:100% 0','background-position:0 0'],
['round','모서리 둥글게 전환',1,'folio shop event','025','12','모서리의 곡률이 변하면서 썸네일에 부드러운 인상을 줍니다.','border-radius:8px','border-radius:32px'],
['spread','제목 자간 확장',2,'brand folio event','235','13','짧은 제목의 글자 사이를 벌려 여백을 강조합니다.','letter-spacing:-.04em','letter-spacing:0'],
['stamp','스탬프 버튼',0,'event learn shop','056','2','누르는 순간 도장을 찍듯 작아져 터치 입력을 확인할 수 있습니다.','','transform:scale(.94) rotate(-3deg)','press'],
['line','가운데에서 양쪽으로',2,'brand folio blog','234','14','제목 중앙에서 시작한 선이 양쪽으로 퍼져 대칭 구도를 살립니다.','background:linear-gradient(currentColor,currentColor) center bottom/0 1px no-repeat','background-size:100% 1px'],
['color','흑백에서 컬러로',1,'folio blog brand','235','14','흑백 썸네일이 원래 색으로 돌아오며 한 작품에 시선을 모읍니다.','filter:grayscale(1)','filter:grayscale(0)'],
['shadow','포스터 오프셋 그림자',2,'event folio','25','23','제목 뒤에 색을 어긋나게 겹쳐 인쇄 포스터처럼 보이게 합니다.','','text-shadow:3px 3px color-mix(in srgb,var(--accent) 38%,transparent)'],
['bracket','버튼 안쪽 테두리',0,'brand app shop','013','14','안쪽에 가는 선을 넣어 주변 간격을 유지하며 버튼을 강조합니다.','','box-shadow:inset 0 0 0 2px currentColor','still'],
['contrast','선명도 높이기',1,'folio shop dash','026','13','채도와 대비를 조금 높여 선택한 이미지가 또렷하게 보입니다.','','filter:contrast(1.12) saturate(1.2)','still'],
['cut','티켓 모서리 자르기',1,'event folio','25','23','대각선으로 모서리를 잘라 초대장처럼 독특한 윤곽을 만듭니다.','clip-path:polygon(0 0,100% 0,100% 100%,0 100%,0 0)','clip-path:polygon(18% 0,100% 0,100% 100%,0 100%,0 18%)'],
].map(([key,title,i,types,g,m,why,base,active,mode='hover'])=>({key,title,target:targets[i],types,g,m,why,base,active,mode,group:['버튼 반응','카드 반응','글자 강조'][i]}))

const actions={bounce:'통통 튀기',headShake:'고개 젓기',heartBeat:'심장 박동',jello:'젤리 비틀기',pulse:'맥박 확대',rubberBand:'고무줄 늘이기',shakeX:'좌우 흔들기',shakeY:'상하 흔들기',swing:'시계추 흔들기',tada:'축하 흔들기',wobble:'뒤뚱거리기',flip:'입체 뒤집기',hinge:'경첩 낙하',jackInTheBox:'상자에서 튀어나오기',roll:'구르기',back:'원근 이동',fade:'투명도 전환',slide:'미끄러지기',zoom:'확대·축소',rotate:'회전',lightSpeed:'기울여 질주',flipX:'가로축 뒤집기',flipY:'세로축 뒤집기'}
const directions={Down:'아래',Up:'위',Left:'왼쪽',Right:'오른쪽',DownLeft:'왼쪽 아래',DownRight:'오른쪽 아래',UpLeft:'왼쪽 위',UpRight:'오른쪽 위',TopLeft:'왼쪽 위',TopRight:'오른쪽 위',BottomLeft:'왼쪽 아래',BottomRight:'오른쪽 아래'}
const frames = animations.map(([key,css,extra])=>{
  const exit=key.includes('Out')||key==='hinge'
  const enter=!exit && (/In/.test(key)||key==='jackInTheBox')
  const group=exit?'퇴장':enter?'등장':'시선 강조'
  const dir=key.match(/(Top|Bottom|Down|Up)?(Left|Right)|Down|Up/)?.[0]
  const action=actions[key.replace(/In|Out/,'').replace(dir||'','').replace('Big','')]||actions[key]
  const title=[action,dir&&directions[dir],key.endsWith('Big')&&'큰 이동',group].filter(Boolean).join(' · ')
  const soft=/^fade|^slide|^pulse/.test(key)
  const why=exit?'닫히는 알림이나 사라질 카드를 한 번 재생한 뒤 화면에서 제거하세요.':enter?'새 콘텐츠가 들어올 때 시작 위치를 알려 줍니다. 첫 화면의 핵심 문구는 기다리지 않고 읽을 수 있게 두세요.':'짧은 반응을 한 번만 재생해 바뀐 상태를 알립니다. 중요한 안내는 글로도 표시하세요.'
  return {key,css,extra,title,group,why,target:enter?(dir?'카드':'제목'):exit?'카드':'버튼',types:soft?'app brand blog learn dash':'event folio shop',g:enter?soft?'234':'25':'56',m:soft?'014':'23',mode:'frame'}
})
export const effects=[...custom,...frames]
export const effectId = fx=>'world-fx-'+fx.key
export function rank({site,goal,mood,touch,reduce,target}){
  const code=sites[site][3]
  const preferred=['버튼','버튼','카드','제목','제목','버튼','카드'][goal]
  return effects.filter(f=> f.group!=='퇴장' && (!touch||f.mode!=='pointer') && (!reduce||f.mode==='still') &&
    (target==='자동'||target===f.target) && !/shake|wobble|headShake|Big/.test(f.key))
    .map(f=>({f,score: (f.target===preferred?3:0)+(f.types.split(' ').includes(code)?6:0)+(f.g.includes(goal)?8:0)+(f.m.includes(mood)?5:0)
      +(touch&&f.mode==='press'?4:0)+(f.mode==='pointer'?2:0)-(f.mode==='frame'?2:0)}))
    .sort((a,b)=>b.score-a.score).map(x=>x.f)
}

export function cssFor(f,color,ms,selector='.shelf-'+f.key){
  const s=selector
  if(f.css) return f.css.replace('@keyframes '+f.key,'@keyframes ps-'+f.key)+'\n@media (prefers-reduced-motion: no-preference) {\n  '+s+' { '+f.extra+' animation: ps-'+f.key+' '+ms+'ms ease both; }\n}'
  const base=s+(f.mode==='inner'?' > *':'')
  const selected=state=>s+state+(f.mode==='inner'?' > *':'')
  const over=[selected(':focus-visible'),selected(':active'),selected('[data-demo]')].join(', ')+(f.mode==='press'?'':', '+selected(':hover'))
  return s+' { --accent:'+color+'; '+f.base+' }\n'+base+' { transition: '+(f.mode==='still'?'none':'all '+ms+'ms cubic-bezier(.2,.7,.2,1)')+'; }\n'+over+' { '+f.active+'; }\n@media (prefers-reduced-motion: reduce) {\n  '+base+' { transition:none; }\n'+(f.mode==='still'?'':'  '+over+' { transform:none; outline:2px solid currentColor; outline-offset:3px; }')+'\n}'
}
