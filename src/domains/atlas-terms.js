import colors from './atlas/color.json' with {type:'json'}
import formats from './atlas/formats.json' with {type:'json'}
import units from './atlas/units.json' with {type:'json'}
import elements from './atlas/elements.json' with {type:'json'}
import markdown from './atlas/markdown.json' with {type:'json'}
import regex from './atlas/regex.json' with {type:'json'}
import statuses from './atlas/status.json' with {type:'json'}
import emojis from './atlas/emoji.json' with {type:'json'}
import signs from './atlas/signs.json' with {type:'json'}
import locales from './atlas/locale.json' with {type:'json'}

const mdn = 'https://developer.mozilla.org/en-US/docs/Web/'
const code = text => text.codePointAt(0).toString(16).toUpperCase().padStart(4,'0')
function card(type, key, category, group, name, en, description, usage, prompt, keywords, source, data) {
  const id = 'atlas-' + type + '-' + key
  return {
    id, kind:id, category, group, name, en, description, usage, prompt, keywords,
    source:{label:source[0],url:source[1]}, atlas:{type,...data},
  }
}
const tasks = {
  '문서와 구획':'회사 소개 페이지', '글과 목록':'블로그 글', '문단과 도해':'연구 결과 페이지',
  '글자 의미':'행사 안내문', '기술 문서와 수정':'API 설명서', '언어와 조판':'다국어 사전',
  '표의 구조':'월별 매출표', '양식 구성':'참여 신청서', '상태와 대화':'업로드 화면', '미디어와 리소스':'작품 소개 페이지',
}
export function contrast(hex, ink) {
  const luma = h => h.slice(1).match(/../g).reduce((sum, pair, i) => {
    const v = parseInt(pair,16)/255
    return sum + [.2126,.7152,.0722][i] * (v <= .04045 ? v/12.92 : ((v+.055)/1.055)**2.4)
  },0)
  const a = luma(hex), b = luma(ink)
  return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)
}
export const colorTerms = colors.map(([group,css,ko,hex,aliases])=>{
  const ink = contrast(hex,'#000000') >= contrast(hex,'#FFFFFF') ? '#000000' : '#FFFFFF'
  const rgb = 'rgb(' + hex.slice(1).match(/../g).map(x=>parseInt(x,16)).join(', ') + ')'
  return card('color',css,'웹 색상',group,ko + ' 색상',css,
    'CSS에서 ' + css + '로 지정하는 ' + group + ' 계열의 색입니다. ' + hex + '와 ' + rgb + '로도 표현합니다.',
    '배경을 ' + hex + '로 채우면 흑백 중 ' + (ink==='#000000'?'검은색':'흰색') + ' 글자가 더 선명합니다. 대비는 약 ' + contrast(hex,ink).toFixed(2) + ' 대 1입니다.',
    '발표 표지에 ' + ko + '(' + hex + ')를 사용하고 제목과 본문에 어울리는 글자색과 실제 명암비를 알려 줘.',
    [css,hex,rgb,'PPT CSS 색깔 컬러 배색 대비 HEX',...aliases],['W3C · CSS Named Colors','https://www.w3.org/TR/css-color-4/#named-colors'],{css,hex,ink,rgb,aliases})
})
export const formatTerms = formats.map(([group,ext,name,action,mime])=>card('format',ext,'파일 형식',group,name,'.'+ext,
  '.' + ext + ' 파일은 ' + action + '할 때 씁니다. 대표 MIME 유형은 ' + mime + '입니다.',
  '업로드 화면에서 .' + ext + ' 확장자를 안내하고 응답의 Content-Type과 비교하세요. 프로그램과 운영체제에 따라 다른 값으로 전달될 수 있습니다.',
  name + '을 사용하는 상황과 호환성 제약을 정리하고, ' + action + '하기 좋은 대안 두 가지를 비교해 줘.',
  [ext,mime,'파일 확장자 MIME Content-Type 다운로드 업로드'],['MIME 유형 · ' + mime, mime.includes('/x-') || mime==='audio/wav' ? 'https://github.com/jshttp/mime-db/blob/master/db.json' : 'https://www.iana.org/assignments/media-types/media-types.xhtml#'+mime.split('/')[0]],{ext,mime}))
const httpGroups = ['','정보 응답','성공 응답','리디렉션','클라이언트 오류','서버 오류']
export const statusTerms = statuses.map(([number,reason,title,description,example])=>card('status',number,'HTTP 상태',httpGroups[Math.floor(number/100)],number+' '+title,number+' '+reason,
  description,example,'HTTP '+number+' '+reason+' 응답이 발생하는 상황을 설명하고 개발 로그 예제와 사용자 화면에 표시할 적절한 안내 문구를 구분해 줘.',
  [reason,String(number),'API HTTP 응답 상태 코드'],['MDN · HTTP ' + number,mdn+'HTTP/Reference/Status/'+number],{number,reason,example}))
export const elementTerms = elements.map(([group,tag,title,action,html,placeholder])=>card('html',tag,'HTML',group,title+' <'+tag+'>','HTML <'+tag+'>',
  '<'+tag+'> 요소는 '+action+'할 때 씁니다.',tasks[group]+'에서 '+title+'의 역할을 살펴보세요. 예시에서 해당 태그의 위치와 주변 요소를 함께 확인하세요.',
  tasks[group]+'에 <'+tag+'> 요소를 사용해 '+action+'하는 시맨틱 HTML 예시를 만들고 접근성 측면의 확인 사항을 알려 줘.',
  [tag,title,'태그 요소 HTML 마크업'],['MDN · <'+tag+'>',mdn+'HTML/Reference/Elements/'+(tag==='h1'?'Heading_Elements':tag)],{tag,html,placeholder}))
export const markdownTerms = markdown.map(([group,name,en,raw,renderedFor,output])=>card('md',en.toLowerCase().replaceAll(' ','-'),'마크다운',group,name,en,
  renderedFor,'문서의 '+group+' 부분에서 ‘'+name+'’ 예시의 원문과 미리보기를 대조하세요. 사용하는 편집기에 따라 표시가 달라질 수 있습니다.',
  'GitHub README에서 ‘'+name+'’ 문법을 활용해 팀용 안내 문단을 써 줘. 예시는 다음과 같아.\n'+raw,
  [raw,'마크다운 Markdown GitHub GFM README'],['GitHub Flavored Markdown · 명세','https://github.github.com/gfm/'],{raw,output}))
export const regexTerms = regex.map(([group,name,pattern,sample,desc],i)=>card('regex',i+1,'정규식',group,name,(['Digit','Non-digit', 'Word','Separator','Space','Non-space'][i] || (i===10?'Lowercase':i===11?'Uppercase':'RegExp'))+' /'+pattern+'/gu',
  desc,'‘'+sample+'’에서 /'+pattern+'/gu 패턴이 고른 부분을 확인하고 입력을 바꿔 보세요. JavaScript의 유니코드 모드를 사용합니다.',
  'JavaScript 정규식 /'+pattern+'/gu로 ‘'+sample+'’에서 일치하는 부분을 추출해 줘. 예상과 달리 일치할 수 있는 반례도 하나 보여 줘.',
  [pattern,'정규표현식 regex regexp JavaScript 패턴'],['MDN · 정규식 문법',mdn+'JavaScript/Guide/Regular_expressions/Cheatsheet'],{pattern,sample}))
export const emojiTerms = emojis.map(([group,sign,name,en,keys,place,usage])=>card('emoji',code(sign),'이모지',group,name+' 이모지',en+' emoji',
  '‘'+name+'’으로 검색하는 '+group+' 기호입니다. 문자 코드는 U+'+code(sign)+'입니다.',
  place+'에서 '+usage+' 앞에 '+sign+' 기호를 붙여 보세요. 기호만 남기지 말고 뜻을 짧게 적으면 기기별로 모양이 달라도 이해하기 쉽습니다.',
  place+'에 쓸 짧은 제목을 '+sign+' 기호가 있는 버전과 없는 버전으로 각각 써 줘. '+usage+'가 분명하게 드러나야 해.',
  [sign,Array.from(sign)[0],code(sign),...keys,'이모티콘 emoji unicode'],['Unicode · '+en,'https://unicode.org/emoji/charts/full-emoji-list.html#'+sign.codePointAt(0).toString(16)],{sign,place,usage}))
export const signTerms = signs.map(([category,group,sign,name,en,sample,description])=>card('sign',code(sign),category,group,name,en+' · U+'+code(sign),
  description,'‘'+sample+'’처럼 표시합니다. 기호를 복사한 뒤 사용 중인 글꼴에서도 모양이 같은지 확인하세요.',
  name+'('+sign+')를 사용하는 짧은 예시 세 개를 ‘'+sample+'’처럼 작성하고 비슷한 기호와의 차이도 설명해 줘.',
  [sign,code(sign),en,sample,'유니코드 특수문자 unicode 기호 PPT'],['Unicode · U+'+code(sign),'https://util.unicode.org/UnicodeJsps/character.jsp?a='+code(sign)],{sign,sample}))
export const localeTerms = locales.map(([group,tag,language,region,en,native])=>card('locale',tag.toLowerCase(),'현지화',group,language+' 표기 · '+region,en+' · '+tag,
  tag+'는 '+region+' 지역의 '+language+' 표기를 지정하는 언어 태그입니다. 이 언어의 현지 이름은 '+native+'입니다.',
  region+'용 앱의 주문 날짜와 가격표를 만들 때 '+tag+'로 날짜 순서, 숫자 구분자, 통화 기호 위치를 확인하세요. 통화와 시간대는 별도로 지정합니다.',
  'React에서 '+tag+'에 맞춰 날짜와 금액을 표시하는 Intl 예시를 작성해 줘. 통화 코드를 따로 입력받고 한국어 표기와 비교해 줘.',
  [tag,language,region,native,'국제화 다국어 i18n locale 언어 코드 BCP 47 번역 Intl'],['MDN · Intl 로케일',mdn+'JavaScript/Reference/Global_Objects/Intl#locales_argument'],{tag,language,native}))
export const unitTerms = units.map(([group,name,abbr,en,factor,offset,use],i)=>{
  const ref = units.find(row=>row[0]===group && row[2]!==abbr)
  const value = Number(((factor+offset-ref[5])/ref[4]).toPrecision(9))
  return card('unit',i+1,'단위 변환',group,name+' ('+abbr+')',en+' · '+abbr,
    group+' 단위인 '+name+'의 기호는 '+abbr+'입니다. 1 '+abbr+'의 환산값은 약 '+value+' '+ref[2]+'입니다.',
    use+' 자료에서 '+abbr+' 값을 다른 단위로 통일할 때 씁니다. 원본 수치를 유지하고 마지막 단계에서 반올림하세요.',
    use+'의 값을 '+abbr+'에서 '+ref[2]+' 단위로 바꾸는 계산식을 설명하고 엑셀에 넣을 수식 예시를 만들어 줘.',
    [name,abbr,en,'도량형 단위 계산기 환산'],group==='인쇄 치수'?['W3C · 절대 길이','https://www.w3.org/TR/css-values-4/#absolute-lengths']:['Pint · 단위 정의','https://github.com/hgrecco/pint/blob/master/pint/default_en.txt'],{abbr,factor,offset})
})
export const atlasCollections = [
  colorTerms, elementTerms, unitTerms, formatTerms, statusTerms, regexTerms, markdownTerms,
  signTerms.filter(t=>t.category==='수학 기호'), signTerms.filter(t=>t.category==='편집 기호'), emojiTerms, localeTerms,
]
