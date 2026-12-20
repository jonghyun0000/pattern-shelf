import React, { useId, useState } from 'react'
import { styleLabTerms } from './stylelab-terms.js'
import './stylelab-examples.css'

const lessons = new Map(styleLabTerms.map(term => [term.kind, term]))
const copy = '바다가 보이는 작은 책방에서 전시가 열립니다. 여름을 담은 사진과 그림을 한자리에서 만나세요. 매주 토요일에는 작가와 함께 걷는 해변 산책도 마련됩니다.'
const photo = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="110"><rect width="300" height="110" fill="#abd7d1"/><circle cx="46" cy="45" r="30" fill="#ffb955"/><path d="M0 84L138 13L293 86V110H0" fill="#2c8b7e"/><path d="M53 110L235 40L300 80V110" fill="#18545c"/><path d="M274 12v24l-25 0z" fill="white"/></svg>`)
const pixel = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAMklEQVR4nGP4ejQZgoTSU5EZDHAOMoJKoIlCEEICyPj//z+cgVcHTjvQJCAiDFjdCkQASvJdZB5vXH4AAAAASUVORK5CYII='
const nodes = (values = ['A', 'B', 'C']) => values.map((text, i) => <span key={i} className="node">{text}</span>)
// Additional context for selectors and custom properties that rely on other markup.
const context = {
  states: '완료 = .done, #featured  ·  완료와 검토 = .important  ·  보류 = data-step="hold"',
  files: '각 파일 이름을 data-file 속성에 저장합니다.',
  fan: '.tile마다 --lean에 -33deg, 0deg, 33deg를 지정합니다.',
  tokens: '세 요소의 배경색, 글자색, 테두리에 var(--brand)를 사용합니다.',
  theme: '글자와 배경에 light-dark()로 밝은색·어두운색 쌍을 지정합니다.',
  stack: 'A는 부모 안에서 z-index가 5이고, B는 부모 밖에서 1입니다.',
  clip: '점선 상자는 overflow: clip으로 넘치는 부분을 잘라냅니다.',
  backface: 'Y축으로 180도 돌린 카드를 앞에서 바라봅니다.',
  layers: '두 번째 카드를 translateZ(54px)로 앞에 둡니다.',
  perspective: 'Y축으로 53도 돌린 카드입니다.',
}
const tile = <div className="tile">R<span>↗</span></div>

function Scene({ scene, uid }) {
  switch (scene) {
    case 'box': return <div className="label">요약</div>
    case 'measure': return <div className="label">Style Lab Grid</div>
    case 'vertical': return <div className="label">바다의 색을 담은 책</div>
    case 'highlight': return <div><span className="mark">한 줄이 넘어가도 배경과 여백이 글자를 감싸요</span></div>
    case 'photo': case 'back': case 'origin': case 'wash': return <div className="image"/>
    case 'overlay': case 'glass': case 'rtl': return <div className="panel">{scene === 'rtl' ? 'بداية' : 'SUMMER'}</div>
    case 'paragraph': case 'columns': case 'ellipsis': return <div className="text">{copy}</div>
    case 'spread': return <><div className="headline">여름 전시</div>{copy}</>
    case 'spaces': return <div className="text">{'장소      바다책방\n날짜      7월 1일\n시간      오후 4시'}</div>
    case 'url': return <div className="text">summerbookstoregallery.example.com/exhibition</div>
    case 'code': return <pre className="text">{'main {\n\twidth: 50%;\n\tcolor: coral;\n}'}</pre>
    case 'inline': return <div>{nodes()}</div>
    case 'wrapper': case 'subgrid': return <><div className="bundle">{nodes(['A','B'])}</div>{nodes(['C','D'])}</>
    case 'stack': return <><div className="bundle"><div className="node">A</div></div><div className="other">B</div></>
    case 'flow': return <div className="bundle"><div className="mini"/>여름 기획전</div>
    case 'float': case 'clear': case 'wrap': return <><div className="mini"/><div className="text">바다가 보이는 작은 책방에서 여름 기획전이 열립니다. 함께 산책해요.</div></>
    case 'clip': return <div className="bundle"><div className="mini"/></div>
    case 'baseline': return nodes(['₩', '120', '만'])
    case 'wraprow': return nodes([1,2,3,4,5,6])
    case 'grid': case 'dense': case 'implicit': case 'areas': return nodes([1,2,3,4])
    case 'few': return nodes([1,2])
    case 'tiles': return nodes([1,2,3,4,5,6])
    case 'overlap': return <><div className="image"/><div className="panel">NEW</div></>
    case 'triangle': return <div className="shape"/>
    case 'sign': case 'solid': case 'outlined': case 'borderpic': case 'theme': return <div className="sign">Studio</div>
    case 'swatch': return <><span/><span className="chip"/><span/></>
    case 'crop': case 'pixel': return <img alt="" src={scene === 'crop' ? photo : pixel}/>
    case 'title': return <div className="headline">여름의 색</div>
    case 'latin': case 'filltext': case 'underline': return <div className="headline">Agency</div>
    case 'icon': return <div><span className="icon"/> Studio</div>
    case 'bidi': return <div dir="rtl">الرمز <span className="code">#UX-24!</span> هنا</div>
    case 'table': case 'talltable': case 'col':
      return <table><caption>여름 전시 일정</caption><colgroup><col/><col/><col/></colgroup><tbody>
        <tr><td>7월</td><td>바다 사진전</td><td>오전</td></tr>
        <tr><td>8월</td><td>작가 산책</td><td/></tr>
      </tbody></table>
    case 'count': case 'list': case 'listlong': case 'nested':
      return <ol className="tree">
        <li data-label="완료"><span>{scene === 'listlong' ? '사진과 그림으로 본 여름의 바다' : '사진 전시'}</span>
          {scene === 'nested' && <ol><li><span>여름 풍경</span></li></ol>}</li>
        <li data-label="예정"><span>책방 투어</span></li>
        <li data-label="예정"><span>해변 산책</span></li>
      </ol>
    case 'quote': return <q>여름의 색</q>
    case 'toc': return <>{['사진 전시','책방 투어','해변 산책'].map((t,i) => <div key={t}>{t}<span className="leader"/>{i*5+1}</div>)}</>
    case 'transform': case 'perspective': case 'depth': case 'backface': return tile
    case 'layers': return <div className="bundle">{tile}{tile}</div>
    case 'pair': case 'mirror': return <>{tile}{tile}</>
    case 'fan': return <>{tile}{tile}{tile}</>
    case 'svg': return <svg width="260" height="116" viewBox="0 0 260 116">
      <rect width="72" height="50" x="44" y="48" fill="#bee0da"/>
      <rect className="stamp" width="72" height="50" x="44" y="48" fill="#136f66" rx="6"/>
    </svg>
    case 'states': return <>
      <span className="node important done" id={uid+'-featured'}>완료</span>
      <span className="node" data-step="hold">보류</span>
      <span className="node important">검토</span><span className="node">발행</span>
    </>
    case 'files': return ['ux.ai','ui.pdf','ux.pdf'].map(file => <span key={file} className="node" data-file={file}>{file}</span>)
    case 'only': return <><div className="bundle">{nodes(['A'])}</div><div className="bundle">{nodes(['B','C'])}</div></>
    case 'empty': return nodes(['월','','수',''])
    case 'language': return <><span className="node" lang="en">Hi</span><span className="node" lang="ko">안녕</span><span className="node" lang="es">Hola</span></>
    case 'types': return <><h4>전시 소개</h4><p>바다 풍경</p><p>작가 약력</p></>
    default: return nodes()
  }
}

function Demo({ lesson, live }) {
  const uid = 'sl' + useId().replace(/[^a-zA-Z0-9-]/g, '')
  const [applied, setApplied] = useState(true)
  const { scene, name, target, off, on } = lesson
  const selector = target.replace('#featured', '#' + uid + '-featured')
  const css = applied ? on : off
  return <div className={live ? 'sl-demo sl-live' : 'sl-demo'}>
    <svg className="sl-board" viewBox="0 0 300 154" role="img" aria-label={name + (applied ? ' 적용' : ' 기본')}>
      <foreignObject x="0" y="0" width="300" height="154">
        <div id={uid} className={'sl-world sl-' + scene} xmlns="http://www.w3.org/1999/xhtml">
          <style>{`#${uid} ${selector} { ${css} }`}</style>
          <div className="rack"><Scene scene={scene} uid={uid}/></div>
        </div>
      </foreignObject>
    </svg>
    {live && <div className="sl-controls">
      <div>{[false, true].map(on => <button type="button" key={String(on)} aria-pressed={applied === on} onClick={() => setApplied(on)}>{on ? '적용' : '기본'}</button>)}</div>
      {context[scene] && <small>{context[scene]}</small>}
      <code>{target} {'{ ' + css + ' }'}</code>
    </div>}
  </div>
}

export default function StyleLabExamples({ kind, live }) {
  const lesson = lessons.get(kind)
  return lesson ? <Demo key={kind} lesson={lesson} live={live}/> : null
}
