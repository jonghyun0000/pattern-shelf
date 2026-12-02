import React, { useState } from 'react'
import './chart-atlas-examples.css'

const teal = '#167782'
const blue = '#477eae'
const gold = '#ca8332'
const ink = '#294758'
const muted = '#a8c4c4'
const light = '#dce9e6'
const fills = [teal, gold, blue]
const L = 38, R = 268, T = 14, B = 102
const X = fraction => L + (R - L) * fraction
const Y = fraction => B - (B - T) * fraction
const span = (length, callback) => Array.from({ length }, (_, i) => callback(i))
const sum = values => values.reduce((a, b) => a + b, 0)
const points = coords => coords.map(pair => pair.join(',')).join(' ')
const series = (values, max, min = 0) => values.map((v, i) => [X(i / (values.length - 1)), Y((v - min) / (max - min))])
const polyline = (coords, color = teal, width = 3) => <polyline points={points(coords)} stroke={color} strokeWidth={width} fill="none" strokeLinejoin="round" strokeLinecap="round"/>
const circle = (x, y, radius, color = teal) => <circle cx={x} cy={y} r={radius} fill={color}/>
const rect = (x, y, w, h, color) => <rect x={x} y={y} width={w} height={h} fill={color}/>
const line = (x1, y1, x2, y2, color = muted, width = 1) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={width}/>
const label = (x, y, value, anchor = 'middle') => <text x={x} y={y} textAnchor={anchor}>{value}</text>
const group = (items, fn) => items.map((item, i) => <g key={i}>{fn(item, i)}</g>)
const shade = (count, max) => ['#eff4ed', '#c4dfd4', '#85bfb7', '#489d9c', teal, '#13505e'][Math.min(5, Math.round(count * 5 / max))]

function Axes({ x = [], y = [] }) {
  return <g className="atlas-axes">
    {group(y, ([frac, name]) => <>{line(L, Y(frac), R, Y(frac), light)}{label(L - 5, Y(frac) + 3, name, 'end')}</>)}
    {line(L, T, L, B)}{line(L, B, R, B)}
    {group(x, ([frac, name]) => <>{line(X(frac), B, X(frac), B + 3)}{label(X(frac), B + 15, name)}</>)}
  </g>
}
const endpoints = (from, to) => [[0, from], [1, to]]
const weekTicks = endpoints('1주', '6주')

// Gaussian kernel density with a fixed observation scale shared by the sample views.
function densityAt(values, position, bandwidth) {
  return sum(values.map(v => Math.exp(-0.5 * ((position - v) / bandwidth) ** 2)))
    / (values.length * bandwidth * Math.sqrt(2 * Math.PI))
}
const sample = [1, 2, 2, 2, 3, 3, 4, 5, 6, 6, 6, 7]
function distributions(type, alt) {
  if (type === 'histogram') {
    const width = alt ? 4 : 2
    const bins = Array(8 / width).fill(0)
    sample.forEach(v => { bins[Math.floor(v / width)]++ })
    return ['배송 시간 12건', '가로 시간 · 세로 건수', ['2시간 단위', '4시간 단위'],
      alt ? '0~4시간 미만 6건, 4~8시간 미만 6건으로 두 막대의 높이가 같아요.' : '2~4시간 미만 구간의 관측이 5건으로 가장 많아요.',
      <><Axes x={span(bins.length + 1, i => [i / bins.length, i * width])} y={[[0, 0], [.5, 3], [1, 6]]}/>
        {group(bins, (n, i) => rect(X(i / bins.length) + .7, Y(n / 6), (R - L) / bins.length - 1.4, B - Y(n / 6), teal))}</>]
  }
  if (type === 'box') {
    // Quartiles here use the medians of the lower and upper halves, excluding the middle observation.
    const data = [1, 2, 3, 4, 5, 6, alt ? 14 : 8]
    const [q1, mid, q3] = [data[1], data[3], data[5]]
    const fence = q3 + 1.5 * (q3 - q1)
    const upper = Math.max(...data.filter(v => v <= fence))
    const x = v => X(v / 15)
    return ['창구 대기 시간 7건', '분 · 수염 기준 1.5 × IQR', ['최장 8분', '최장 14분'],
      alt ? '14분은 위 울타리 12분을 넘어 점으로 분리돼요. 위 수염은 6분에 끝납니다.' : '상자 범위는 2~6분이며 중앙값은 4분입니다. 8분은 수염 안에 들어요.',
      <><Axes x={[[0, 0], [1 / 3, 5], [2 / 3, 10], [1, 15]]}/>{line(x(1), 55, x(upper), 55, ink, 2)}
        {rect(x(q1), 40, x(q3) - x(q1), 30, '#82bcb5')}{line(x(mid), 39, x(mid), 71, ink, 3)}
        {group([1, upper], v => line(x(v), 45, x(v), 65, ink, 2))}{alt && circle(x(14), 55, 5, gold)}</>]
  }
  if (type === 'violin') {
    const values = alt ? [2, 2, 2, 3, 3, 7, 7, 8, 8, 8] : [3, 4, 4, 5, 5, 5, 5, 6, 6, 7]
    const side = span(61, i => [X(i / 60), densityAt(values, i / 6, .68) * 97])
    const shape = [...side.map(([x, w]) => [x, 57 - w]), ...side.slice().reverse().map(([x, w]) => [x, 57 + w])]
    return ['상담 소요 시간 10건', '가로 시간(분) · 폭은 밀도', ['한 봉우리', '두 봉우리'],
      alt ? '2~3분과 7~8분에서 양쪽 폭이 넓어져 두 부류가 드러나요.' : '5분 근처에서 폭이 가장 넓어 시간이 한곳에 모입니다.',
      <><Axes x={[[0, 0], [.5, 5], [1, 10]]}/><polygon points={points(shape)} fill="#6baea8" stroke={teal} strokeWidth="1.5"/>{line(L, 57, R, 57, ink)}</>]
  }
  if (type === 'ecdf') {
    const threshold = alt ? 3 : 2
    const values = [1, 1, 2, 2, 2, 3, 3, 4, 4, 5]
    let trace = [[L, B]]
    for (const v of [...new Set(values)]) {
      const frac = values.filter(t => t <= v).length / values.length
      trace.push([X(v / 5), trace.at(-1)[1]], [X(v / 5), Y(frac)])
    }
    const frac = values.filter(t => t <= threshold).length / values.length
    return ['응답이 끝난 비율', '가로 초 · 세로 누적 비율', ['2초 이하', '3초 이하'],
      threshold + '초 안에 10건 중 ' + (frac * 10) + '건이 끝났어요. 선택한 계단의 높이는 ' + (frac * 100) + '%입니다.',
      <><Axes x={[[0, 0], [.4, 2], [.6, 3], [1, 5]]} y={[[0, '0%'], [.5, '50%'], [1, '100%']]}/>{polyline(trace)}{line(X(threshold / 5), B, X(threshold / 5), Y(frac), gold, 2)}{circle(X(threshold / 5), Y(frac), 4, gold)}</>]
  }
  if (type === 'strip') {
    const seen = {}
    return ['사용성 테스트 시간', '가로 시간(분) · 한 점은 한 사람', ['점 겹치기', '겹침 펼치기'],
      alt ? '가로 위치를 그대로 두고 점을 세로로 쌓자 2분과 6분에 각각 세 명이 보여요.' : '같은 시간은 같은 자리에 놓여 관측 12개 중 7개 위치만 보입니다.',
      <><Axes x={[[0, 0], [.25, 2], [.5, 4], [.75, 6], [1, 8]]}/>
        {group(sample, v => { const row = seen[v] || 0; seen[v] = row + 1; return circle(X(v / 8), 69 - (alt ? row * 11 : 0), 4.6) })}</>]
  }
  if (type === 'density') {
    const bw = alt ? 1.5 : .45
    const coords = span(81, i => [X(i / 80), Y(densityAt(sample, i / 10, bw) / .34)])
    return ['같은 배송 시간 표본', '가로 시간 · 세로 확률 밀도', ['대역폭 0.45', '대역폭 1.5'],
      alt ? '개별 관측의 영향을 넓게 펴서 작은 봉우리들이 부드럽게 이어져요.' : '관측이 모인 2시간과 6시간 부근에 서로 다른 봉우리가 남아요.',
      <><Axes x={[[0, 0], [.5, 4], [1, 8]]} y={[[0, 0], [.2 / .34, 0.2]]}/><polygon points={points([[L, B], ...coords, [R, B]])} fill="#bedbd1"/>{polyline(coords)}</>]
  }
  if (type === 'ridge') {
    const centers = [10, 12, alt ? 17 : 13]
    return ['요일에 따른 도착 시각', '가로 시각 · 행별 밀도', ['보통 금요일', '야간 행사일'],
      alt ? '금요일 분포만 오른쪽으로 이동해 17시 주변이 가장 두꺼워졌어요.' : '세 요일의 봉우리는 차례로 10시, 12시, 13시 부근입니다.',
      <><Axes x={endpoints('6시', '22시')}/>{group(centers, (c, j) => {
        const base = 39 + 26 * j
        const coords = span(65, i => [X(i / 64), base - 28 * Math.exp(-.5 * ((6 + i / 4 - c) / 1.6) ** 2)])
        return <>{label(L - 8, base, ['월', '수', '금'][j], 'end')}<polygon points={points([[L, base], ...coords, [R, base]])} fill={['#bed9d5', '#82b5b0', '#50979a'][j]} stroke={teal}/></>
      })}</>]
  }
  const sd = alt ? 3 : 1
  return ['팀별 평균 처리 시간', '점은 평균 · 선은 ±1 표준편차', ['A팀 편차 1분', 'A팀 편차 3분'],
    'A팀의 평균은 5분이고 표시 범위는 ' + (5 - sd) + '~' + (5 + sd) + '분입니다. B팀 평균은 7분으로 유지돼요.',
    <><Axes x={[[0, '0분'], [.5, '5분'], [1, '10분']]}/>{group([[5, sd], [7, 1.5]], ([mean, dev], i) => {
      const y = 39 + 38 * i, x1 = X((mean - dev) / 10), x2 = X((mean + dev) / 10)
      return <>{label(L - 5, y + 4, ['A', 'B'][i], 'end')}{line(x1, y, x2, y, teal, 2)}{line(x1, y - 6, x1, y + 6, teal, 2)}{line(x2, y - 6, x2, y + 6, teal, 2)}{circle(X(mean / 10), y, 4.5)}</>
    })}</>]
}

function relationships(type, alt) {
  const dots = [[.12, .23], [.23, .3], [.29, .42], [.38, .37], [.48, .5], [.58, .55], [.68, .7], [.83, .78]]
  if (type === 'scatter') {
    return ['매장의 노출과 방문', '가로 노출(천 회) · 세로 방문(백 명)', ['8개 매장', '특이 매장 추가'],
      alt ? '오른쪽 아래의 아홉 번째 매장은 노출에 비해 방문이 적습니다.' : '여덟 점은 오른쪽으로 갈수록 대체로 높아져요. 점 하나가 매장 하나입니다.',
      <><Axes x={endpoints(0, 10)} y={endpoints(0, 10)}/>{group(dots, ([x, y]) => circle(X(x), Y(y), 4))}{alt && circle(X(.94), Y(.18), 5, gold)}</>]
  }
  if (type === 'bubble') {
    const visitors = alt ? 80 : 20
    return ['세 지점의 이용 행태', '가로 체류(분) · 세로 전환율 · 원 면적은 방문자', ['C지점 20명', 'C지점 80명'],
      alt ? 'C의 방문자가 네 배가 되어 원의 반지름은 두 배가 됐어요. 체류와 전환 좌표는 그대로예요.' : '주황색 C지점은 방문자 20명입니다. 원의 크기는 위치와 다른 지표를 담습니다.',
      <><Axes x={endpoints(0, 10)} y={endpoints('0%', '10%')}/>{group([[.25, .33, 45], [.48, .64, 32], [.76, .43, visitors]], ([x,y,n], i) =>
        <>{circle(X(x),Y(y),Math.sqrt(n)*1.9,i===2 ? gold : muted)}{label(X(x),Y(y)+3,['A','B','C'][i])}</>)}</>]
  }
  if (type === 'hexbin') {
    const bins = []
    const bump = alt ? 4 : 2
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 8; col++) {
        const count = Math.round(13 * Math.exp(-((col - bump) ** 2 / 4 + (row - 2) ** 2 / 2)))
        bins.push({count, x:48 + col * 25 + (row % 2) * 12.5, y:22 + row * 16})
      }
    }
    return ['두 센서 값의 빈도', '한 육각형은 두 값의 구간 · 최댓값 13건', ['오전 관측', '오후 관측'],
      alt ? '세로 위치는 같지만 가장 진한 13건의 칸이 오른쪽으로 옮겨갔어요.' : '왼쪽 가운데의 진한 칸에는 13건이 들어 있습니다. 흰색에 가까울수록 드문 구간이에요.',
      <><Axes x={endpoints('센서 X 낮음','높음')} y={endpoints('낮음','Y 높음')}/>{group(bins, ({count,x,y}) => {
        const coords = span(6, i => [x + 13.8 * Math.cos((i * 60 - 30) * Math.PI / 180), y + 10.5 * Math.sin((i * 60 - 30) * Math.PI / 180)])
        return <polygon points={points(coords)} fill={shade(count,13)} stroke="#fff" strokeWidth=".5"/>
      })}</>]
  }
  if (type === 'parallel') {
    const axes = [52,148,244], scores = alt ? [7,9,8] : [7,3,8]
    return ['제품별 평가 점수', '세 축 모두 0~10점 · 위쪽이 높은 점수', ['A 기본형', 'A 내구 개선'],
      alt ? 'A의 내구 점수가 9점이 되면서 세 축에서 모두 B보다 높아졌어요.' : '청록색 A는 속도와 편의에서 앞서고 주황색 B는 내구에서 앞섭니다.',
      <>{group(axes, (x,i) => <>{line(x,T,x,B,muted,2)}{label(x,118,['속도','내구','편의'][i])}</>)}
        {group([scores,[4,7,5]], (s,i) => polyline(s.map((v,j)=>[axes[j],Y(v/10)]),i===0?teal:gold))}
        {label(30,21,'10')}{label(31,B,'0')}</>]
  }
  if (type === 'ternary') {
    const v = alt ? [60,25,15] : [30,40,30]
    const vertices = [[145,15],[58,95],[232,95]]
    const xy = [0,1].map(d => sum(v.map((n,i)=>n/100*vertices[i][d])))
    return ['제작·운영·유통 예산', '세 비중의 합은 100%', ['기본 배분', '제작 집중'],
      '제작 ' + v[0] + '%, 운영 ' + v[1] + '%, 유통 ' + v[2] + '%의 위치입니다. 위 꼭짓점에 가까울수록 제작 비중이 커져요.',
      <><polygon points={points(vertices)} fill="#e4eeea" stroke={muted} strokeWidth="2"/>
        {group(vertices,(a,i)=> {const b=vertices[(i+1)%3],c=vertices[(i+2)%3];return line((a[0]+b[0])/2,(a[1]+b[1])/2,(a[0]+c[0])/2,(a[1]+c[1])/2,muted)})}
        {circle(xy[0],xy[1],5,gold)}{label(145,11,'제작')}{label(58,113,'운영')}{label(232,113,'유통')}</>]
  }
  if (type === 'heatmap') {
    const values = [[2,4,6,3,2],[5,6,alt?9:3,5,1],[1,3,2,4,1]]
    return ['요일과 시간별 문의', '가상 상담센터 · 0~9건', ['보통 주간', '수요일 행사'],
      alt ? '수요일 오후가 9건으로 가장 진한 칸이 됐어요.' : '수요일 오전과 화요일 오후가 각 6건입니다. 같은 수에는 같은 색을 씁니다.',
      <>{group(values,(row,i)=><>{label(40,37+i*27,['오전','오후','저녁'][i],'end')}{group(row,(v,j)=><>{rect(47+j*43,21+i*27,41,24,shade(v,10))}<text x={67+j*43} y={38+i*27} textAnchor="middle" style={{fill:v>=6?'white':ink}}>{v}</text></>)}</>)}
        {group(['월','화','수','목','금'],(v,i)=>label(67+i*43,116,v))}</>]
  }
  return ['4주간의 일별 방문', '가상 28일 · 연한 칸 1명 / 진한 칸 8명', ['평일 집중', '주말 집중'],
    alt ? '토·일 열에 방문이 몰립니다. 요일별 패턴이 세로로 반복돼요.' : '월~금 열이 진하고 주말은 칸마다 1명입니다.',
    <>{group(['월','화','수','목','금','토','일'],(day,i)=>label(61+i*30,16,day))}
      {group([0,1,2,3],row=><>{label(36,39+row*22,(row+1)+'주','end')}{group([0,1,2,3,4,5,6],col=>{
        const busy=alt ? col>=5 : col<5, val=busy ? 5+(row+col)%4 : 1
        return rect(49+col*30,24+row*22,25,18,shade(val,8))
      })}</>)}</>]
}

function timeCharts(type, alt) {
  const base = [22, 36, 30, 45, 39, alt ? 63 : 48]
  if (type === 'line') {
    const values = [22,36,30,45,39,48], path = series(values,60)
    return ['주차별 방문자', '가로 주차 · 세로 방문자(명)', ['모두 측정', '3주차 누락'],
      alt ? '3주차가 비어 선이 끊깁니다. 미측정치를 0명으로 그리지 않았어요.' : '매주 한 번씩 측정한 여섯 값을 시간순으로 연결했어요.',
      <><Axes x={weekTicks} y={endpoints(0,60)}/>{alt ? <>{polyline(path.slice(0,2))}{polyline(path.slice(3))}</> : polyline(path)}
        {group(path,([x,y],i)=>(!alt||i!==2)&&circle(x,y,3))}</>]
  }
  if (type === 'step') {
    const when = alt ? .8 : .4
    return ['주차별 좌석 한도', '가로 주차 · 세로 좌석(개)', ['3주차 변경', '5주차 변경'],
      (alt?'5':'3')+'주차에 한도가 40석에서 70석으로 한 번에 바뀝니다. 두 변경점 사이에서는 일정해요.',
      <><Axes x={[[0,'1주'],[.4,'3주'],[.8,'5주'],[1,'6주']]} y={[[0,0],[.5,40],[.875,70]]}/>
        {polyline([[L,Y(.5)],[X(when),Y(.5)],[X(when),Y(.875)],[R,Y(.875)]])}</>]
  }
  if (type === 'index') {
    const raw=[[50,55,65,70,75,80],[100,110,112,115,120,125]], k=alt?2:0
    return ['두 점포의 방문 지수', '기준 주 = 100 · 청록 A / 주황 B', ['1주차 기준', '3주차 기준'],
      alt ? '3주에서 6주 사이 A는 약 123, B는 약 112가 됩니다.' : '첫 주 대비 마지막 주 A는 160, B는 125입니다. 이 값은 방문자 수가 아닌 지수예요.',
      <><Axes x={weekTicks} y={[[.3,'100'],[.9,'160']]}/>{line(L,Y(.3),R,Y(.3),muted,1.5)}
        {group(raw,(s,i)=>polyline(series(s.map(v=>100*v/s[k]),170,70),fills[i]))}{circle(X(k/5),Y(.3),4,ink)}</>]
  }
  if (type === 'moving') {
    const v=[10,18,9,22,14,28], window=alt?5:3, coords=series(v,30)
    const avg=v.map((_,i)=>i<window-1?null:[X(i/5),Y(sum(v.slice(i-window+1,i+1))/window/30)]).filter(Boolean)
    return ['일별 문의와 최근 평균', '점은 원자료 · 선은 이동평균(건)', ['최근 3일','최근 5일'],
      '마지막 날을 포함한 최근 '+window+'일 평균은 '+(sum(v.slice(-window))/window).toFixed(1)+'건입니다. 첫 '+(window-1)+'일은 평균선이 비어 있어요.',
      <><Axes x={endpoints('1일','6일')} y={endpoints(0,30)}/>{group(coords,([x,y])=>circle(x,y,3.5,muted))}{polyline(avg)}{group(avg,([x,y])=>circle(x,y,3))}</>]
  }
  if (type === 'band') {
    const middle=[30,32,36,39,44,46], widths=alt?[3,4,7,10,12,15]:[3,3,4,4,5,5]
    const top=series(middle.map((v,i)=>v+widths[i]),65), low=series(middle.map((v,i)=>v-widths[i]),65)
    return ['수요 예측 시나리오', '회색 띠는 시나리오 범위 · 건/주', ['좁은 범위','넓은 범위'],
      alt ? '6주차의 범위는 31~61건으로 커졌지만 기준값은 46건입니다.' : '6주차 기준값은 46건이고 보수·낙관 시나리오는 41~51건이에요.',
      <><Axes x={weekTicks} y={endpoints(0,65)}/><polygon points={points([...top,...low.reverse()])} fill="#b7cccf"/>{polyline(series(middle,65))}</>]
  }
  if (type === 'bump') {
    const ranks=[[3,3,2,2,1,alt?2:1],[1,2,1,1,2,alt?1:2],[2,1,3,3,3,3]]
    return ['주간 상품 순위','1위가 위 · A 청록 / B 주황 / C 파랑',['5주 순서 유지','마지막 주 역전'],
      alt ? '6주차에 B가 A를 제치고 1위가 됐어요. 선 사이 간격은 순위 한 단계입니다.' : 'A는 3위로 출발해 5주차에 1위가 됐어요.',
      <><Axes x={weekTicks} y={[[0,'3위'],[.5,'2위'],[1,'1위']]}/>{group(ranks,(s,i)=>polyline(s.map((v,j)=>[X(j/5),Y((3-v)/2)]),fills[i]))}</>]
  }
  if (type === 'spark') {
    return ['지점별 최근 6주 방문','행별 축 0~70명 · 마지막 값', ['일반 주간','A지점 행사'],
      alt ? 'A지점 마지막 주가 63명으로 바뀌며 첫 행 끝이 위로 솟습니다.' : '숫자 옆의 작은 선을 보면 A지점은 들쭉날쭉 증가하고 B지점은 완만합니다.',
      <>{group([base,[25,28,29,31,35,37]],(s,i)=>{const y=48+i*48;return <>{label(45,y,['A점','B점'][i],'end')}{line(53,y+8,247,y+8,light)}{polyline(s.map((v,j)=>[62+j*28,y+6-v*.53]),fills[i],2)}{label(239,y,s.at(-1)+'명')}</>})}</>]
  }
  if (type === 'area') {
    const coords=series(base,70)
    return ['주간 활성 계정','가로 주차 · 세로 계정 수',['기본 추이','6주차 행사'],
      '6주차는 '+base.at(-1)+'개 계정입니다. 채운 면적은 각 주의 0 기준 규모를 드러냅니다.',
      <><Axes x={weekTicks} y={endpoints(0,70)}/><polygon points={points([[L,B],...coords,[R,B]])} fill="#94c7bb"/>{polyline(coords)}</>]
  }
  const a=[20,30,26,16,18,alt?45:23], b=[12,15,23,27,21,15]
  const low=a.map((v,i)=>-(v+b[i])/2), mid=a.map((v,i)=>low[i]+v), high=b.map((v,i)=>mid[i]+v)
  const ribbon=(bottom,top,color)=><polygon points={points([...series(top,34,-34),...series(bottom,34,-34).reverse()])} fill={color}/>
  return ['장르별 주간 재생','띠 두께는 재생 수 · 청록 재즈 / 주황 팝',['평소 재생','재즈 특집'],
    '마지막 주에 재즈 '+a.at(-1)+'회, 팝 15회예요. 화면 중심을 기준으로 띠가 위아래로 함께 넓어집니다.',
    <><Axes x={weekTicks}/>{ribbon(low,mid,'#69a9a2')}{ribbon(mid,high,'#e0ab67')}</>]
}

function comparisons(type, alt) {
  if (type === 'grouped') {
    const groups=[[30,alt?55:34],[42,38],[25,35]]
    return ['세 제품의 월 판매','청록 지난달 / 주황 이번 달 · 개', ['기본 실적','A제품 판촉'],
      'A제품은 지난달 30개에서 이번 달 '+groups[0][1]+'개로 늘었어요. 각 제품 안에서 월 간격을 맞췄습니다.',
      <><Axes x={[]} y={endpoints(0,60)}/>{group(groups,(s,i)=><>{group(s,(v,j)=>rect(60+i*72+j*19,Y(v/60),17,B-Y(v/60),fills[j]))}{label(78+i*72,118,['A','B','C'][i])}</>)}</>]
  }
  if (type === 'diverging') {
    const values = [alt?-8:8, -4, 12], zero=X(.5)
    return ['지역별 인원 증감','지난달 대비 · 왼쪽 감소 / 오른쪽 증가', ['북부 증가','북부 감소'],
      '북부가 '+(alt?'8명 감소해 기준선 왼쪽에 놓입니다.':'8명 증가해 기준선 오른쪽에 놓입니다.'),
      <>{line(zero,10,zero,B,ink)}{group(values,(v,i)=>{
        const y=19+i*30, len=Math.abs(v)*7
        return <>{label(42,y+13,['북부','중부','남부'][i],'end')}{rect(v<0?zero-len:zero,y,len,18,v<0?gold:teal)}{label(v<0?zero-len-5:zero+len+5,y+13,v>0?'+'+v:v,v<0?'end':'start')}</>
      })}{label(zero,119,'0명')}</>]
  }
  if (type === 'dumbbell') {
    const rows = [[50,alt?82:61],[63,68],[56,71]]
    return ['행사 전후 만족도','회색 전 / 청록 후 · 100점 만점',['기본 조사','A지점 개선'],
      'A지점은 50점에서 '+rows[0][1]+'점으로 '+(rows[0][1]-50)+'점 올랐어요. 점 사이의 길이가 변화 폭입니다.',
      <><Axes x={[[0,40],[.5,65],[1,90]]}/>{group(rows,([a,b],i)=>{
        const y=28+i*30, x=v=>X((v-40)/50)
        return <>{label(29,y+4,['A','B','C'][i])}{line(x(a),y,x(b),y,muted,3)}{circle(x(a),y,5,muted)}{circle(x(b),y,5)}</>
      })}</>]
  }
  if (type === 'bullet') {
    const value=alt?92:67
    return ['이번 주 해결 건수','목표 80건 · 배경 구간 0~50~75~100건',['67건 해결','92건 해결'],
      alt ? '목표 눈금보다 12건 더 해결했어요. 진한 막대가 목표선을 지납니다.' : '목표 눈금까지 13건이 남았어요. 막대 끝은 67건입니다.',
      <><Axes x={[[0,0],[.5,50],[1,100]]}/>{group([[0,.5], [.5,.75], [.75,1]],([a,b],i)=>rect(X(a),38,(b-a)*(R-L),35,['#eef0dc','#d8e1cd','#adcfbe'][i]))}
        {rect(L,48,(R-L)*value/100,15,teal)}{line(X(.8),31,X(.8),78,ink,3)}{label(X(.8),24,'목표 80')}</>]
  }
  if (type === 'lollipop') {
    const rows=[['개발',22],['영상',48],['기획',31]]
    if(alt) rows.sort((a,b)=>b[1]-a[1])
    return ['주제별 신청자','한 점은 한 주제 · 명', ['등록 순서','인원 순서'],
      alt ? '영상 48명, 기획 31명, 개발 22명 순입니다. 점을 따라 내려가면 순위를 읽을 수 있어요.' : '등록 순서에서는 영상의 점이 두 번째 줄에 있어요. 가장 오른쪽의 점이 최댓값입니다.',
      <><Axes x={endpoints(0,50)}/>{group(rows,([name,v],i)=>{
        const y=27+i*30, end=X(v/50)
        return <>{label(L-5,y+4,name,'end')}{line(L,y,end,y,teal,2)}{circle(end,y,5)}</>
      })}</>]
  }
  if(type === 'pyramid') {
    const age=['장년','중년','청년'], cols=[[12,15],[26,22],[alt?32:18,24]]
    return ['두 집단의 연령별 인원','왼쪽 A / 오른쪽 B · 최대 눈금 40명',['기존 집단','A 청년 유입'],
      '청년은 A '+cols[2][0]+'명, B 24명입니다. 양쪽 막대 모두 가운데 0명에서 출발해요.',
      <>{line(146,12,146,B,ink)}{group(cols,([a,b],i)=><>{label(34,31+29*i,age[i],'end')}{rect(146-a*2.5,18+29*i,a*2.5,17,teal)}{rect(147,18+29*i,b*2.5,17,gold)}</>)}
        {label(46,119,'40')}{label(146,119,'0')}{label(246,119,'40')}</>]
  }
  const names=['배송','계정','결제','기타']
  const counts=alt?[25,35,20,10]:[55,35,20,10]
  const rows=counts.map((value,i)=>({name:names[i],value})).sort((a,b)=>b.value-a.value)
  const total=sum(counts), top2=(rows[0].value+rows[1].value)/total*100
  let running=0
  const dots=rows.map((r,i)=>{running+=r.value;return [68+i*51,Y(running/total)]})
  return ['문의 원인의 누적 비율','왼쪽 건수 · 오른쪽 누적 비율',['개선 전','배송 개선'],
    '상위 두 원인인 '+rows[0].name+'·'+rows[1].name+'이 전체의 '+top2.toFixed(1)+'%입니다.',
    <><Axes y={endpoints(0,60)}/>{group(rows,(r,i)=><>{rect(52+i*51,Y(r.value/60),32,B-Y(r.value/60),'#a3c4be')}{label(68+i*51,117,r.name)}</>)}
      {polyline(dots,gold,2.5)}{group(dots,([x,y])=>circle(x,y,3,gold))}{label(274,T+2,'100%','start')}{label(274,B,'0%','start')}</>]
}

const ringColors=[teal,'#e7b47d','#7392b0','#adcec3']
function arcSector(cx,cy,outer,inner,start,end,color) {
  const at = (r,f) => [cx + r*Math.cos(f*2*Math.PI-Math.PI/2),cy + r*Math.sin(f*2*Math.PI-Math.PI/2)].join(' ')
  const big = end-start>.5?1:0
  const d='M '+at(outer,start)+' A '+outer+' '+outer+' 0 '+big+' 1 '+at(outer,end)
    +' L '+at(inner,end)+' A '+inner+' '+inner+' 0 '+big+' 0 '+at(inner,start)+' Z'
  return <path d={d} fill={color} stroke="#fffdf6" strokeWidth="1"/>
}
function compositions(type, alt) {
  if (type === 'waffle') {
    const n=alt?76:42
    return ['체험을 마친 사람','100명 중 한 칸은 1명',['42명 완료','76명 완료'],
      '100명 중 '+n+'명이 체험을 완료했어요. 채워진 칸이 10개면 10%입니다.',
      <>{group(span(100,i=>i),i=>rect(47+(i%10)*10,8+Math.floor(i/10)*10,8,8,i<n?teal:light))}
        {label(204,60,n+'%')}{label(204,80,n+' / 100명')}</>]
  }
  if (type === 'donut') {
    const p=alt?.73:.41
    return ['방문 기기 구성','단일 선택 응답 100건',['모바일 41건','모바일 73건'],
      '모바일은 '+Math.round(100*p)+'%, PC는 '+Math.round(100*(1-p))+'%입니다. 두 호를 모두 더하면 고리 하나가 돼요.',
      <>{arcSector(116,63,48,29,0,p,teal)}{arcSector(116,63,48,29,p,1,'#cadbd3')}{label(116,66,Math.round(p*100)+'%')}
        {circle(193,51,4)}{label(206,55,'모바일','start')}{circle(193,77,4,'#cadbd3')}{label(206,81,'PC','start')}</>]
  }
  if (type === 'treemap') {
    const share=alt?.7:.4, left=38, width=218, h=78
    const onlineW=width*share
    return ['예산 100의 세부 구성','전체 면적 합계 100 · 세로 경계는 채널',['온라인 40','온라인 70'],
      '온라인 '+Math.round(share*100)+'을 광고와 제작에 반씩 배분합니다. 오프라인은 남은 '+Math.round(100-share*100)+'을 행사와 인쇄로 나눠요.',
      <>{label(left,16,'온라인','start')}{label(left+onlineW+4,16,'오프라인','start')}
        {group([[left,24,onlineW,h*.5,'광고'],[left,24+h*.5,onlineW,h*.5,'제작'],[left+onlineW,24,width-onlineW,h*.6,'행사'],[left+onlineW,24+h*.6,width-onlineW,h*.4,'인쇄']],([x,y,w,ht,n],i)=><>{rect(x+1,y+1,w-2,ht-2,['#7cb4a9','#b0d1c4','#e5ba89','#f0d9ad'][i])}{label(x+w/2,y+ht/2+4,n)}</>)}</>]
  }
  if (type === 'mosaic') {
    const fromSearch=alt?.7:.4, xs=[33,33+235*fromSearch,268], rates=[.5,.25]
    return ['유입 경로별 구매','너비는 유입 비중 · 진한 칸 높이는 경로 내 구매율',['검색 유입 40%','검색 유입 70%'],
      '검색 유입의 절반이 구매해요. 전체 방문자 중 검색으로 들어와 구매한 비중은 '+Math.round(fromSearch*50)+'%입니다.',
      <>{group(rates,(r,i)=>{const left=xs[i]+1,w=xs[i+1]-xs[i]-2
        return <>{rect(left,17,w,76*(1-r),'#dce9e3')}{rect(left,17+76*(1-r),w,76*r,'#71a99e')}{label(left+w/2,86,Math.round(r*100)+'%')}{label(left+w/2,112,['검색','직접'][i])}</>
      })}</>]
  }
  const share=alt?.68:.4, bounds=[0,share/2,share,share+(1-share)*.6,1]
  return ['콘텐츠 조회 구성','안쪽 채널 · 바깥쪽 세부 코너',['글 40%','글 68%'],
    '안쪽 글 채널은 '+Math.round(share*100)+'%입니다. 글의 두 코너가 바깥에서 그 각도를 절반씩 나눠 가져요.',
    <>{arcSector(115,62,32,12,0,share,'#56988e')}{arcSector(115,62,32,12,share,1,'#dbab77')}
      {group(bounds.slice(0,-1),(start,i)=>arcSector(115,62,50,32,start,bounds[i+1],['#78b6aa','#a7ccc0','#e9bf8a','#efcfaa'][i]))}
      {label(182,47,'글 · 두 코너','start')}{label(182,69,'영상 · 두 코너','start')}{label(182,91,'합계 100%','start')}</>]
}

function connections(type, alt) {
  if (type === 'sankey') {
    const bought=alt?64:32, rest=100-bought, width=72
    const a=width*bought/100, b=width-a
    function ribbon(from,to,thick,color) {
      const d='M 69 '+from+' C 140 '+from+' 151 '+to+' 220 '+to+' v '+thick+
        ' C 151 '+(to+thick)+' 140 '+(from+thick)+' 69 '+(from+thick)+' Z'
      return <path d={d} fill={color}/>
    }
    return ['방문자의 다음 행동','띠 두께는 사람 수 · 유입 100명',['구매 32명','구매 64명'],
      '유입 100명 중 구매 '+bought+'명, 이탈 '+rest+'명입니다. 두 갈래의 두께 합은 왼쪽 전체 두께와 같아요.',
      <>{ribbon(26,15,a,'#78b3a6')}{ribbon(26+a,37+a,b,'#e9c495')}
        {rect(60,26,9,width,ink)}{rect(219,15,8,a,teal)}{rect(219,37+a,8,b,gold)}
        {label(54,64,'유입','end')}{label(233,18+a/2,'구매 '+bought,'start')}{label(233,40+a+b/2,'이탈 '+rest,'start')}</>]
  }
  if (type === 'network') {
    const nodes=[[61,61,'기획'],[135,28,'편집'],[152,93,'검수'],[235,54,'디자인']]
    const links=alt?[[0,1],[1,2],[0,2],[1,3],[2,3]]:[[0,1],[1,2],[0,2]]
    return ['팀 간 공동 작업','원은 팀 · 선은 공동 작업 관계',['기본 협업','디자인 합류'],
      alt ? '디자인 팀이 편집·검수와 연결돼 전체 관계는 다섯 개가 됩니다.' : '기획·편집·검수 세 팀 사이에 관계가 세 개 있고 디자인은 분리되어 있어요.',
      <>{group(links,([a,b])=>line(nodes[a][0],nodes[a][1],nodes[b][0],nodes[b][1],muted,2.5))}
        {group(nodes,([x,y,n],i)=><>{circle(x,y,9,i===3?gold:teal)}{label(x,y+22,n)}</>)}</>]
  }
  const xs=[49,113,177,241], links=alt?[[0,1],[1,2],[0,3]]:[[0,1],[1,2]]
  return ['목차의 교차 참조','호 하나는 한 쌍의 장 사이 참조',['이웃 장 연결','첫 장·끝 장 연결'],
    alt ? '1장과 4장을 잇는 긴 호가 추가됐어요. 길이는 목차에서 떨어진 거리입니다.' : '1장과 2장, 2장과 3장 사이에 참조가 한 개씩 있습니다.',
    <>{line(45,86,245,86,muted)}
      {group(links,([a,b])=><path d={'M '+xs[a]+' 86 A '+(xs[b]-xs[a])/2+' '+(xs[b]-xs[a])*.33+' 0 0 1 '+xs[b]+' 86'} fill="none" stroke={b===3?gold:teal} strokeWidth="3"/>)}
      {group(xs,(x,i)=><>{circle(x,86,5)}{label(x,107,(i+1)+'장')}</>)}</>]
}

// Schematic regions are fictional and carry the same boundaries in each map.
const regions = [
  [[84,24],[162,12],[214,33],[181,60],[119,53],[74,62]],
  [[74,62],[119,53],[181,60],[201,83],[148,89],[101,80],[67,90]],
  [[67,90],[101,80],[148,89],[201,83],[178,107],[109,111],[83,102]],
]
const centers=[[154,38],[132,70],[133,98]]
function maps(type, alt) {
  const n=alt?80:20
  if(type==='choropleth') {
    const rates=[alt?50:20,35,15]
    return ['가상 권역의 이용률','0~60% · 진할수록 이용률 높음',['북부 20%','북부 50%'],
      '북부의 대상자 200명 중 '+(rates[0]*2)+'명이 이용해 '+rates[0]+'%입니다. 각 권역의 대상자 수로 나눠 색을 정해요.',
      <>{group(regions,(region,i)=><><polygon points={points(region)} fill={shade(rates[i],60)} stroke="#fffef6" strokeWidth="2"/>
        <text x={centers[i][0]} y={centers[i][1]+4} textAnchor="middle" style={{fill:rates[i]>=35?'#fff':ink}}>{rates[i]}%</text></>)}</>]
  }
  const base=group(regions,region=><polygon points={points(region)} fill="#dee8dd" stroke="#fffdf5" strokeWidth="2"/>)
  if(type==='symbol') {
    const locations=[[145,38,n],[112,70,32],[152,98,45]]
    return ['세 지점의 방문자','원의 면적은 방문자 수 · 가상 지점',['북부 20명','북부 80명'],
      '북부 지점은 '+n+'명입니다. 20명과 80명을 비교하면 방문자는 네 배, 원의 반지름은 두 배예요.',
      <>{base}{group(locations,([x,y,v],i)=><>{circle(x,y,Math.sqrt(v)*2,i===0?gold:teal)}{label(x+23,y+4,v+'명','start')}</>)}</>]
  }
  const selected=alt?1:0, places=[[134,38,'북부 행사장'],[146,94,'남부 행사장']]
  return ['행사장 찾아가기','가상 약도 · 실제 축척과 다름',['북부 행사장','남부 행사장'],
    places[selected][2]+'을 표시했어요. 두 지점 사이의 중앙역이 위치를 찾을 때 기준점이 됩니다.',
    <>{base}{polyline([[101,27],[134,38],[126,68],[146,94],[172,102]],'#fff',5)}{rect(122,64,8,8,ink)}{label(116,72,'중앙역','end')}
      {group(places,([x,y,n],i)=><>{circle(x,y,i===selected?6:3,i===selected?gold:muted)}{i===selected&&label(x+10,y+4,n,'start')}</>)}{label(237,24,'↑ 북')}</>]
}

const renderers = {}
function register(names, render) {
  for (const name of names.split(' ')) renderers[name] = render
}
register('histogram box violin ecdf strip density ridge errorbar', distributions)
register('scatter bubble hexbin parallel ternary heatmap calendar', relationships)
register('line step index moving band bump spark area stream', timeCharts)
register('grouped diverging dumbbell bullet lollipop pyramid pareto', comparisons)
register('waffle donut treemap mosaic sunburst', compositions)
register('sankey network arc', connections)
register('choropleth symbol locator', maps)

export default function ChartAtlasExamples({ kind, live = false }) {
  const [selected, setSelected] = useState(null)
  const type = kind.slice('chart-atlas-'.length)
  const render = renderers[type]
  if (!render) return null
  const alternate = live && selected === type
  const [title, unit, options, insight, drawing] = render(type, alternate)
  return <div className={'atlas-example ' + (live ? 'atlas-live' : 'atlas-thumb')} aria-hidden={live ? undefined : true}>
    <div className="atlas-sheet">
      <strong>{title}</strong>
      <svg viewBox="0 0 300 128" aria-hidden="true" focusable="false">{drawing}</svg>
      <small>{unit}</small>
    </div>
    {live && <><div className="atlas-options" role="group" aria-label={title+' 비교'}>
      {options.map((option,i)=><button type="button" key={option} aria-pressed={alternate === (i===1)} onClick={()=>setSelected(i===1 ? type : null)}>{option}</button>)}
    </div><p className="atlas-insight" role="status">{insight}</p></>}
  </div>
}
