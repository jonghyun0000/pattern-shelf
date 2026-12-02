import React, { useState } from 'react'
import { Archive, ArrowDown, CalendarDays, Check, Clock3, FileText, GitBranch, Table2 } from 'lucide-react'
import './workflow-lab-examples.css'

const records = [
  { team: '운영팀', event: '봄 워크숍', name: '민서', room: 'A실', number: 'B-01', amount: 12000 },
  { team: '기획팀', event: '여름 워크숍', name: '지우', room: 'B실', number: 'B-02', amount: 24000 },
]
const events = [
  { id: 'e1', name: '현황 회의', version: 1 }, { id: 'e2', name: '편집 회의', version: 2 },
  { id: 'e3', name: '종료 행사', version: 2, deleted: true },
]
const files = ['일정표.pdf', '표지.png', '검토메모.txt']
const won = value => value.toLocaleString('ko-KR') + '원'
const two = value => String(value).padStart(2, '0')
const output = (input, columns, rows, note) => ({ input, columns, rows, note })

function deadline(holidays) {
  const day = new Date('2026-12-04T12:00:00Z')
  let remaining = 2
  while (remaining > 0) {
    day.setUTCDate(day.getUTCDate() + 1)
    if (![0, 6].includes(day.getUTCDay()) && !holidays.includes(day.getUTCDate())) remaining--
  }
  return [day.getUTCMonth() + 1, day.getUTCDate(), ['일','월','화','수','목','금','토'][day.getUTCDay()]]
}

const labs = {
  folder: {
    icon: FileText, name: '납품 폴더', options: ['추가 이벤트', '수정 이벤트'],
    run(n) {
      const change = n ? '수정' : '추가'
      const changes = [['최종.pdf','추가'], ['표지.pdf','수정']]
      const arrived = changes.filter(([,event]) => event === change)
      return output('최종.pdf 추가 · 표지.pdf 수정', ['검출 파일','이벤트'], arrived, change+'에 해당하는 파일만 후속 단계에 전달됩니다.')
    }
  },
  rename: {
    icon: FileText, name: '사진 파일명', options: ['봄 접두어', '여름 접두어'],
    run(n) {
      const prefix = n ? '여름' : '봄'
      const names = ['img04.jpg', 'img06.png']
      return output(names.join(' · '), ['원래 이름', '생성 이름'], names.map((name,i) => [name, prefix+'-'+two(i+1)+name.slice(name.lastIndexOf('.'))]), '순번을 두 자리로 맞추고 원래 확장자를 보존했습니다.')
    }
  },
  document: {
    icon: FileText, name: '확인서 템플릿', options: ['운영팀 행', '기획팀 행'],
    run(n) {
      const row = records[n]
      const pattern = '{{팀명}} / {{행사}}'
      return output(pattern, ['문서 제목','치환된 본문'], [[row.team+' 확인서',pattern.replace('{{팀명}}',row.team).replace('{{행사}}',row.event)]], '같은 서식으로 선택한 팀의 독립 문서 내용을 구성했습니다.')
    }
  },
  mail: {
    icon: FileText, name: '교육 안내 메일', options: ['명단 첫 행', '명단 다음 행'],
    run(n) {
      const {name,room} = records[n]
      const body = '{{이름}}님, {{강의실}}에서 만나요.'
      return output(body, ['수신자','미리 보기'], [[name,body.replace('{{이름}}',name).replace('{{강의실}}',room)]], '이 예시는 내용을 미리 봅니다. 외부 메일 발송은 실행하지 않습니다.')
    }
  },
  pdf: {
    icon: FileText, name: '청구서 PDF', options: ['청구 B-01','청구 B-02'],
    run(n) {
      const row = records[n]
      return output(row.team+' · '+won(row.amount), ['출력 예정 파일','청구액'], [[row.number+'.pdf',won(row.amount)]], row.number+' 서식에 '+row.team+'의 금액이 채워졌습니다. 파일 구성 예시입니다.')
    }
  },
  prefill: {
    icon: FileText, name: '교육 신청서', options: ['A반 링크', 'B반 링크'],
    run(n) {
      const params = new URLSearchParams([['class',n?'B':'A']])
      return output('연습용 링크 · ?'+params, ['열린 문항','초기 값'], [['신청 반',params.get('class')+'반'],['응답 상태','미제출']], '링크는 기본값을 채웁니다. 답을 바꾸거나 아직 제출하지 않을 수 있습니다.')
    }
  },
  delta: {
    icon: GitBranch, name: '일정 동기화', options: ['최초 읽기','다음 변경분'],
    run(n) {
      const baseline = n ? 1 : 0
      const changes = events.filter(e=>n?e.version>baseline:e.version===1)
      return output(n?'저장 지점 v1 · 서버 v2':'저장 지점 없음 · 서버 v1', ['일정','반영 작업'], changes.map(e=>[e.name,e.deleted?'로컬에서 삭제':'로컬에 기록']), '이번 결과까지 반영한 뒤 다음 동기화 지점 v'+(n?2:1)+'을 저장합니다. 버전은 토큰을 설명하기 위한 예시입니다.')
    }
  },
  lock: {
    icon: GitBranch, name: '접수번호 발급', options: ['동시 읽기','잠금 사용'],
    run(n) {
      let sequence = 40
      const snapshots = n ? null : [sequence,sequence]
      const issued = ['접수 A','접수 B'].map((request,i) => {
        const current=n?sequence:snapshots[i]
        sequence=current+1
        return [request,'접수 '+sequence]
      })
      return output('공유 번호 40 · 요청 2건', ['요청','발급 번호'], issued, n?'첫 실행이 잠금을 푼 뒤 다음 실행이 41을 읽어 42를 발급합니다.':'두 실행이 같은 40을 읽어 번호 41이 겹쳤습니다.')
    }
  },
  parallel: {
    icon: GitBranch, name: '처리 대기열', options: ['동시 1개','동시 2개'],
    run(n) {
      const limit=n+1, jobs=['A','B','C','D'], waves=[]
      for(let i=0;i<jobs.length;i+=limit) waves.push([String(waves.length+1)+'차',jobs.slice(i,i+limit).join(' · ')])
      return output('같은 길이의 작업 A · B · C · D', ['처리 차례','실행 작업'], waves, '한 번에 최대 '+limit+'개를 실행하므로 '+waves.length+'차례로 나뉩니다.')
    }
  },
  resume: {
    icon: GitBranch, name: '서류 보관', options: ['실패 기록','보관 재개'],
    run(n) {
      const tasks=[['문서 생성','완료'],['문서 보관',n?'재개 완료':'실패'],['결과 기록',n?'완료':'대기']]
      return output('문서 DOC-14 · 보관 단계 중단', ['단계','상태'], tasks, n?'앞서 만든 DOC-14를 사용해 보관과 결과 기록을 마쳤습니다.':'실패 지점과 입력 문서 ID가 남아 있습니다.')
    }
  },
  dry: {
    icon: FileText, name: '이름 변경 계획', options: ['모의 실행','예시 반영'],
    run(n) {
      const old='초안.txt', target='원고.txt'
      return output(old+' → '+target, ['변경 계획','예시 폴더 상태'], [[target,n?target:old]], n?'연습용 메모리 안의 파일명이 변경됐습니다.':'이름 변경 예정만 확인했습니다. 연습용 폴더에는 이전 이름이 남습니다.')
    }
  },
  feed: {
    icon: GitBranch, name: '피드 구독', options: ['기존 피드','새 글 게시'],
    run(n) {
      const feed=[{title:'11월 편집기',date:'2026-11-28'},{title:'12월 편집기',date:'2026-12-02'}]
      const fresh=feed.slice(0,n+1).filter(a=>a.date>'2026-12-01')
      return output('마지막 확인일 12월 1일', ['새 항목','게시일'], fresh.map(a=>[a.title,a.date]), fresh.length?'신규 항목 한 건을 목록에 전달합니다.':'마지막 확인 이후 새 항목이 없습니다.')
    }
  },
  workday: {
    icon: CalendarDays, name: '업무 마감 달력', options: ['주말만 제외','월요일 휴무'],
    run(n) {
      const [month,day,week]=deadline(n?[7]:[])
      return output('2026년 12월 4일 (금) 접수 · 2영업일', ['휴일 조건','계산된 마감'], [[n?'주말 + 12월 7일':'토·일',month+'월 '+day+'일 ('+week+')']], '접수 다음 날부터 영업일 두 번을 셌습니다.')
    }
  },
  calendar: {
    icon: CalendarDays, name: '행사 일정표', options: ['확정 1건','다음 행사 확정'],
    run(n) {
      const rows=[{day:'12/07',name:'원고 마감',ready:true},{day:'12/10',name:'행사 리허설',ready:!!n}]
      return output(rows.filter(r=>r.ready).length+'행 확정 · 종일 일정', ['날짜','제목 / 모의 ID'], rows.filter(r=>r.ready).map((r,i)=>[r.day,r.name+' / E'+(i+1)]), '확정된 행마다 달력 일정과 원본 행을 연결할 ID가 하나 생깁니다.')
    }
  },
  format: {
    icon: Table2, name: '재고 현황', options: ['입고 전','3개 입고'],
    run(n) {
      const items=[['머그',4+n*3],['컵받침',16]]
      return output('수량이 5개 이하이면 강조', ['품목','수량','규칙'], items.map(([item,q])=>[item,String(q),q<=5?'● 보충':'보통']), '수량이 달라질 때마다 같은 서식 규칙을 평가합니다.')
    }
  },
  'pdf-table': {
    icon: Table2, name: '거래 명세 PDF', options: ['첫 페이지','둘째 페이지'],
    run(n) {
      const pages=[[['펜','4'],['노트','8']],[['클립','20']]]
      return output('명세서.pdf · '+(n+1)+'쪽', ['품목','수량'], pages[n], '표 구조가 인식된 예시 페이지의 '+pages[n].length+'행을 읽었습니다.')
    }
  },
  zip: {
    icon: Archive, name: '납품 아카이브', options: ['전체 파일','승인 파일만'],
    run(n) {
      const picked=files.filter(file=>!n||!file.endsWith('.txt'))
      return output('작업 폴더 3개 파일', ['납품.zip 구성','상태'], picked.map(f=>[f,'포함']), '예상 압축 파일 목록에 '+picked.length+'개가 들어갑니다.')
    }
  },
  child: {
    icon: GitBranch, name: '공통 이름 정리', options: ['환영 흐름','예약 흐름'],
    run(n) {
      const raw=n?'  지우 ':' 민서  ',clean=raw.trim()
      return output((n?'예약':'환영')+' 흐름 · 공백 포함 이름', ['공통 함수 반환','상위 흐름 결과'], [[clean,clean+'님, '+(n?'예약되었습니다.':'환영합니다.')]], '두 흐름이 같은 이름 정리 단계를 호출하고 돌려받은 결과를 사용합니다.')
    }
  },
  csv: {
    icon: Table2, name: '재고 CSV', options: ['쉼표 구분','세미콜론 구분'],
    run(n) {
      const source=['머그;4','컵받침;16'], parsed=source.map(row=>row.split(n?';':','))
      return output(source.join(' / '), n?['품목','수량']:['읽힌 열 하나'], parsed, '따옴표가 없는 예시에서 줄마다 '+parsed[0].length+'열을 읽었습니다.')
    }
  },
  timezone: {
    icon: Clock3, name: '접수 시각 변환', options: ['UTC','서울'],
    run(n) {
      const zone=n?'Asia/Seoul':'UTC',date=new Date('2026-12-02T18:30:00Z')
      const value=new Intl.DateTimeFormat('ko-KR',{timeZone:zone,month:'long',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(date)
      return output('2026-12-02T18:30:00Z', ['표시 시간대','접수 일시'], [[zone,value]], n?'한국 업무 달력에서는 날짜가 12월 3일입니다.':'UTC 기준 접수일은 12월 2일입니다.')
    }
  },
  pivot: {
    icon: Table2, name: '팀별 판매 피벗', options: ['기본 거래','운영팀 펜 +3'],
    run(n) {
      const tx=[['운영팀','펜',4],['운영팀','노트',2],['기획팀','펜',5],['기획팀','노트',1],...(n?[['운영팀','펜',3]]:[])]
      const sum=(team,item)=>String(tx.filter(r=>r[0]===team&&r[1]===item).reduce((total,r)=>total+r[2],0))
      return output('판매 원본 '+tx.length+'행', ['팀','펜','노트'], ['운영팀','기획팀'].map(t=>[t,sum(t,'펜'),sum(t,'노트')]), '원본 행의 팀과 품목이 만나는 칸에 수량 합계를 모았습니다.')
    }
  }
}

function Lab({lab,live}) {
  const [choice,setChoice]=useState(0)
  const n=live?choice:1
  const {input,columns,rows,note}=lab.run(n)
  const Icon=lab.icon
  return <div className={'wlab '+(live?'wlab-live':'wlab-thumb')}>
    <div className="wlab-card"><div className="wlab-title"><Icon aria-hidden="true"/><strong>{lab.name}</strong></div>
      <div className="wlab-input">{input}</div><ArrowDown className="wlab-down" aria-hidden="true"/>
      <table aria-label={lab.name+' 실행 결과'}><thead><tr>{columns.map(c=><th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>{rows.length ? (live?rows:rows.slice(0,2)).map((row,i)=><tr key={i}>{row.map((c,j)=><td key={j} className={c.startsWith('●')?'wlab-alert':undefined}>{c}</td>)}</tr>) : <tr><td colSpan={columns.length}>새 항목 없음</td></tr>}</tbody></table>
    </div>
    {live&&<><div className="wlab-options" role="group" aria-label={lab.name+' 예시 설정'}>{lab.options.map((v,i)=><button key={v} type="button" aria-pressed={choice===i} onClick={()=>setChoice(i)}>{v}</button>)}</div><p role="status"><Check size={14} aria-hidden="true"/><span className="wlab-sr">{lab.options[n]} 선택. </span>{note}</p></>}
  </div>
}

export default function WorkflowLabExamples({kind,live=false}) {
  const lab=labs[kind.replace(/^work-lab-/,'')]
  return lab?<Lab key={kind} lab={lab} live={live}/>:null
}
