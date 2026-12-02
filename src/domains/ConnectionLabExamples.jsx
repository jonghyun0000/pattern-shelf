import React, { useState } from 'react'
import './connection-lab-examples.css'

const json = value => JSON.stringify(value)
const sampleBooks = [{ id: '7', title: '달력' }, { id: '9', title: '도감' }]

function simulator(title, options, build) {
  return { title, options, build }
}
function exchange(request, response, stages, insight) {
  return { request, response, stages, insight }
}

// Each fixture is local. Switching a case replays only the selected example.
const simulations = {
  openapi: simulator('도서관 API 명세', ['목록 연산', '단건 연산'], detail => {
    const path = detail ? '/books/{id}' : '/books'
    const operation = detail ? 'getBook' : 'listBooks'
    const result = detail ? 'Book' : 'Book[]'
    return exchange('GET ' + path, 'operationId: ' + operation + '\n200 응답: ' + result,
      [path, operation, result], detail ? '필수 경로 변수 id로 한 권을 지정하고 Book 객체를 받습니다.' : '목록 경로에는 id가 없으며 책 객체들의 배열을 받습니다.')
  }),
  mock: simulator('목록 화면의 모의 응답', ['책 두 권', '빈 목록'], empty => {
    const body = empty ? [] : sampleBooks
    return exchange('GET /books', json(body), ['로컬 픽스처', 'HTTP 200', body.length + '권'],
      empty ? '빈 배열도 성공 응답입니다. 화면에는 등록된 책이 없다는 안내를 보여 줍니다.' : '목록은 픽스처에 있는 달력·도감 두 제목을 그립니다.')
  }),
  sse: simulator('보고서 진행 이벤트', ['진행 중', '완료 이벤트 도착'], complete => {
    const events = complete ? [10, 65, 100] : [10, 65]
    const wire = events.map(value => 'data: ' + json({percent:value})).join('\n\n') + '\n\n'
    const last = events.at(-1)
    return exchange('GET /progress\nAccept: text/event-stream', wire, ['연결 1개', events.length + '개 이벤트', last + '%'],
      complete ? '같은 연결로 100% 이벤트를 받았습니다. 이제 작업 구독을 닫을 수 있습니다.' : '두 이벤트가 도착했습니다. 클라이언트는 연결을 유지하며 후속 진행률을 기다립니다.')
  }),
  websocket: simulator('보드의 카드 선택', ['카드 2 선택', '카드 7 선택'], alt => {
    const card = alt ? 7 : 2
    return exchange('클라이언트 → 서버\n' + json({select:card}), '서버 → 클라이언트\n' + json({selected:card}),
      ['연결 열림', '선택 '+card, '확인 '+card], '한 연결에서 카드 '+card+' 선택을 전송한 뒤 반대 방향으로 확인 메시지를 받았습니다.')
  }),
  'long-poll': simulator('알림을 기다리는 요청', ['알림 도착', '대기 기한 도달'], timeout => {
    const waited = timeout ? 20 : 7
    return exchange('GET /updates\n최대 대기 20초', timeout ? '204 No Content' : '200 OK\n{"event":"편집 완료"}',
      ['요청 시작', waited+'초 대기', '다음 요청'], timeout ? '이 예제 서버는 20초 동안 소식이 없으면 빈 응답을 끝내고 클라이언트가 다음 요청을 시작하게 합니다.' : '7초에 편집 완료 소식이 도착해 응답이 끝납니다. 다음 소식을 기다리려면 새 요청을 엽니다.')
  }),
  etag: simulator('보관한 도서 목록 재검증', ['동일한 목록', '목록 변경'], updated => {
    const cached='"v1"', current=updated?'"v2"':'"v1"', same=cached===current
    return exchange('GET /books\nIf-None-Match: '+cached, same?'304 Not Modified\n본문 없음':'200 OK\nETag: '+current+'\n'+json(sampleBooks),
      ['저장 '+cached,'서버 '+current,same?'보관본 사용':'새 본문 저장'], same ? '목록의 식별자가 같아 전송된 본문 없이 저장한 목록을 그립니다.' : '서버의 식별자가 달라 새 목록과 새 ETag를 함께 보관합니다.')
  }),
  'if-match': simulator('서로 다른 편집 시점', ['다른 편집 없음', '다른 편집 먼저 저장'], edited => {
    const current=edited?'"v8"':'"v7"', match=current==='"v7"'
    return exchange('PUT /notes/4\nIf-Match: "v7"', match?'200 OK\nETag: "v8"':'412 Precondition Failed',
      ['읽은 버전 7','서버 '+current,match?'수정 반영':'충돌 발견'], match ? '읽은 뒤 서버 내용이 그대로여서 새 문서를 저장했습니다.' : '다른 편집이 먼저 적용됐습니다. 최신 문서와 내 변경을 비교한 뒤 다시 저장합니다.')
  }),
  range: simulator('8바이트 파일 읽기', ['앞 4바이트', '뒤 4바이트'], back => {
    const file='ABCDEFGH', start=back?4:0, end=start+3
    return exchange('GET /letters\nRange: bytes='+start+'-'+end,'206 Partial Content\nContent-Range: bytes '+start+'-'+end+'/8\n'+file.slice(start,end+1),
      ['8바이트 파일',start+'~'+end,'4바이트 수신'], '0부터 세는 위치 '+start+'~'+end+'를 모두 포함해 '+file.slice(start,end+1)+'를 받았습니다.')
  }),
  encoding: simulator('반복 JSON의 전송 크기', ['일반 본문', 'gzip 본문'], compressed => {
    const data=json({notes:Array(16).fill('weekly report')})
    const original=new TextEncoder().encode(data).length
    // 50 bytes is the gzip size of this exact UTF-8 fixture, measured with zlib.gzipSync.
    const wire=compressed?50:original
    return exchange('GET /notes\nAccept-Encoding: '+(compressed?'gzip':'identity'),
      (compressed?'Content-Encoding: gzip\n':'')+'Content-Type: application/json\nContent-Length: '+wire,
      [original+' B 원본',wire+' B 전송','메모 16개'], '이 예시 본문은 '+wire+'바이트로 전송됩니다. 전송 헤더를 뺀 크기이며 해제 후 JSON 본문은 '+original+'바이트입니다.')
  }),
  problem: simulator('예약 입력 오류 분류', ['날짜 오류', '수량 오류'], quantity => {
    const problem = {type:'https://booking.example/problems/'+(quantity?'quantity':'date'),title:quantity?'수량 오류':'날짜 오류',status:422,detail:quantity?'1개 이상 선택해 주세요.':'시작일을 종료일 이전으로 선택해 주세요.'}
    return exchange('POST /reservations\n'+(quantity?'수량 = 0':'시작일 > 종료일'),'application/problem+json\n'+json(problem),
      ['요청 검사', 'HTTP 422', problem.title], '화면은 type으로 오류 유형을 구분합니다. 안내에는 “'+problem.detail+'”를 표시합니다.')
  }),
  patch: simulator('배열에 적용할 연산', ['항목 추가', '항목 제거'], remove => {
    const items=['기획','편집'], op=remove?{op:'remove',path:'/items/1'}:{op:'add',path:'/items/-',value:'검수'}
    if(remove) items.splice(1,1)
    else items.push(op.value)
    return exchange(json([op]),json({items}),['기획 · 편집',op.op,items.length+'개 항목'],
      remove ? '인덱스 1은 두 번째 위치입니다. 편집 항목만 빠지고 기획이 남습니다.' : '배열 경로 끝의 -는 마지막 다음 위치입니다. 기존 항목 뒤에 검수가 붙습니다.')
  }),
  merge: simulator('프로필 필드 병합', ['별명 수정', '별명 삭제'], remove => {
    const patch={alias:remove?null:'서가'}, record={id:'u1',alias:'달',lang:'ko'}
    if(patch.alias===null) delete record.alias
    else record.alias=patch.alias
    return exchange(json(patch),json(record),['원본 3필드','병합',Object.keys(record).length+'필드'],
      remove ? 'alias가 null이므로 멤버가 삭제됩니다. 패치에서 생략한 id와 lang은 유지됩니다.' : '별명이 서가로 바뀌고 함께 보내지 않은 id와 lang은 유지됩니다.')
  }),
  include: simulator('글과 작성자 연결', ['글만 조회', '작성자도 포함'], include => {
    const author={type:'people',id:'2'}
    const body={data:{type:'articles',id:'1',relationships:{author:{data:author}}}}
    if(include) body.included=[{...author,attributes:{name:'하나'}}]
    return exchange('GET /articles/1'+(include?'?include=author':''),json(body),['글 1', 'people / 2',include?'이름 하나':'식별자만'],
      include ? '포함된 people/2의 name을 읽어 같은 응답으로 작성자 이름 하나를 표시합니다.' : '응답에는 작성자의 유형과 ID만 들어 있어 이름을 표시할 수 없습니다.')
  }),
  fieldset: simulator('글 카드에 필요한 필드', ['제목만', '제목과 요약'], full => {
    const names=full?['title','summary']:['title'], source={title:'전시',summary:'그림 열두 점',body:'전체 본문'}
    const attributes=Object.fromEntries(names.map(name=>[name,source[name]]))
    return exchange('GET /articles/1?fields[articles]='+names.join(','),json({data:{type:'articles',id:'1',attributes}}),
      ['글 리소스',names.length+'개 필드','카드 표시'], full ? 'title과 summary를 받았어요. 요청하지 않은 body는 속성 목록에 없습니다.' : 'title만 전달됩니다. summary가 응답에 없다는 사실만으로 원본 요약이 비었다고 판단할 수 없습니다.')
  }),
  link: simulator('서버가 알려 주는 페이지', ['첫 페이지', '마지막 페이지'], last => {
    const links=last?{prev:'/books?page=1'}:{next:'/books?page=2'}
    const header=Object.entries(links).map(([rel,url])=>'<'+url+'>; rel="'+rel+'"').join(', ')
    return exchange('GET /books?page='+(last?2:1),'Link: '+header,['서버 응답',Object.keys(links)[0],links.next?'더 보기':'목록 끝'],
      links.next?'다음 요청 주소는 서버가 반환한 '+links.next+'입니다.':'prev 관계만 있어 이전으로 돌아갈 수 있어요. 다음 페이지가 없어 더 보기를 숨깁니다.')
  }),
  utc: simulator('한국 시각을 UTC로', ['오전 9시', '오전 1시'], early => {
    const local='2026-05-02T'+(early?'01':'09')+':00:00+09:00', universal=new Date(local).toISOString()
    return exchange(local,universal,['한국 5월 2일','UTC 변환',universal.slice(5,10)],
      early ? '한국 5월 2일 오전 1시는 UTC 5월 1일 16시입니다. 같은 순간의 달력 날짜가 달라요.' : '한국 오전 9시는 UTC 0시입니다. 문자열 끝의 Z가 UTC를 나타냅니다.')
  }),
  csv: simulator('도서 제목을 CSV로', ['쉼표 포함', '따옴표 포함'], quote => {
    const value=quote?'작은 "별"':'해, 달'
    const escaped='"'+value.replaceAll('"','""')+'"'
    return exchange(json({id:7,title:value}), 'id,title\r\n7,'+escaped,['원본 2필드','CSV 인용','결과 2열'],
      quote ? '제목 안의 큰따옴표를 두 번 적어 별 앞뒤의 따옴표를 보존합니다.' : '제목 전체를 따옴표로 묶어 해와 달 사이의 쉼표가 새로운 열을 만들지 않게 합니다.')
  }),
  ndjson: simulator('조각을 이어 행 읽기', ['첫 조각만', '다음 조각 합침'], more => {
    const part1='{"id":1}\n{"id":', part2='2}\n', raw=part1+(more?part2:'')
    const lines=raw.split('\n'), pending=lines.pop(), rows=lines.map(value=>JSON.parse(value))
    return exchange(raw,'완성 행 '+json(rows)+'\n남은 조각 '+(pending||'없음'),['수신 조각 '+(more?2:1)+'개', '개행 구분', rows.length+'행 처리'],
      more ? '남은 조각에 2}와 개행이 붙어 두 번째 객체도 완성됐습니다.' : '첫 행만 파싱합니다. 아직 닫히지 않은 두 번째 객체는 다음 조각까지 보관합니다.')
  }),
  'async-job': simulator('내보내기 작업 상태', ['처리 중', '완료'], done => {
    const status=done?{state:'done',result:'/reports/7.csv'}:{state:'running'}
    return exchange('POST /exports → 202\nLocation: /jobs/7','GET /jobs/7 → 200\n'+json(status),
      ['요청 접수','상태 확인',done?'CSV 준비':'생성 중'], done ? '상태 응답에 결과 주소가 생겼습니다. 이제 결과를 내려받는 링크를 표시합니다.' : '접수는 끝났지만 파일 생성은 진행 중입니다. 상태 주소에서 다음 진행 상태를 확인합니다.')
  }),
  cors: simulator('공개 목록의 읽기 허용', ['등록한 웹앱', '다른 웹앱'], other => {
    const allowed='https://desk.example', origin=other?'https://notes.example':allowed, readable=allowed===origin
    return exchange('GET /catalog\nOrigin: '+origin,'Access-Control-Allow-Origin:\n'+allowed,
      ['페이지의 출처','허용 출처 비교',readable?'본문 읽기':'읽기 제한'], readable ? '페이지 출처가 허용값과 같아 브라우저 스크립트가 이 공개 목록 응답을 읽습니다.' : '응답의 허용 출처와 페이지 출처가 달라 브라우저가 이 페이지 스크립트에 본문을 제공하지 않습니다.')
  }),
}

export default function ConnectionLabExamples({kind,live=false}) {
  const [selected,setSelected]=useState(null)
  const spec=simulations[kind.slice('connect-lab-'.length)]
  if(!spec) return null
  const alternate=live && selected===kind
  const example=spec.build(alternate)
  return <div className={'cnlab-example '+(live?'cnlab-live':'cnlab-thumb')} aria-hidden={live?undefined:true}>
    <div className="cnlab-sheet"><strong>{spec.title}</strong>
      <div className="cnlab-steps">{example.stages.map((stage,i)=><span key={i}>{stage}</span>)}</div>
      <div className="cnlab-exchange">
        <div><small>입력</small><code>{example.request}</code></div>
        <div><small>결과</small><code>{example.response}</code></div>
      </div>
    </div>
    {live && <><div className="cnlab-controls" role="group" aria-label={spec.title+' 조건'}>
      {spec.options.map((option,i)=><button key={option} type="button" aria-pressed={alternate===(i===1)} onClick={()=>setSelected(i===1?kind:null)}>{option}</button>)}
    </div><p role="status" className="cnlab-insight">{example.insight}</p></>}
  </div>
}
