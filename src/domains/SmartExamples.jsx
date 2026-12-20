import React, { useRef, useState } from 'react'
import { Download, PencilLine, RotateCcw } from 'lucide-react'
import { smartTerms } from './smart-terms.js'
import './smart-examples.css'

const templates = new Map(smartTerms.map(t => [t.id, t]))
const ink = '#173f42', ocean = '#196861', sky = '#b8dfda', mist = '#e2efed'
const sun = '#f2c56f', rose = '#e89170', paper = '#fffef9', stroke = '#658b87'
const palette = [ocean, sky, sun, rose]
const tint = i => palette[i % palette.length]
const colorOn = fill => fill === ocean || fill === ink ? paper : ink

function word(value, x, y, width = 70, color = ink, size = 14) {
  const letters = Array.from(value)
  const fontSize = Math.min(size, width / Math.max(letters.length, 1))
  return <text x={x} y={y+fontSize*.34} fontSize={fontSize} fill={color} textAnchor="middle" fontWeight="700">{value}</text>
}
function box(value, x, y, w, h, fill = mist, r = 5) {
  return <g><rect x={x-w/2} y={y-h/2} width={w} height={h} rx={r} fill={fill}/>
    {value && word(value, x, y, w-10, colorOn(fill))}</g>
}
function dot(value, x, y, r, fill = ocean) {
  return <g><circle cx={x} cy={y} r={r} fill={fill}/>
    {value && word(value, x, y, r*1.69, colorOn(fill))}</g>
}
function line(d, width = 2, color = stroke) {
  return <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"/>
}
function pointer(x, y, u, v, both = false, color = ocean) {
  const length = Math.hypot(u-x,v-y)
  const angle = Math.atan2(v-y,u-x)*180/Math.PI
  return <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    {line('M0 0H'+(length-4),2.5,color)}
    <path d={`M${length} 0l-8 -5v10z`} fill={color}/>
    {both && <path d="M0 0l8 -5v10z" fill={color}/>}
  </g>
}
function banner(value, x, y, w, h, fill, angle = 0) {
  return <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    <path d={`M${-w/2} ${-h/2}h${w-15}v-7L${w/2} 0l-15 ${h/2+7}v-7H${-w/2}Z`} fill={fill}/>
    {value && word(value,-5,0,w-24,colorOn(fill))}
  </g>
}
function repeat(n, draw) {
  return Array.from({length:n}, (_,i)=><g key={i}>{draw(i)}</g>)
}
function wedge(value,x,y,r,start,end,fill) {
  const point = (deg, radius) => [x+radius*Math.cos(deg*Math.PI/180), y+radius*Math.sin(deg*Math.PI/180)]
  const [tx,ty] = point((start+end)/2,r*.57)
  return <g><path d={`M${x} ${y}L${point(start,r)}A${r} ${r} 0 ${end-start>180?1:0} 1 ${point(end,r)}Z`} fill={fill} stroke={paper} strokeWidth="2"/>
    {value && word(value,tx,ty,r*.74,colorOn(fill))}</g>
}
function chevrons(items, closed) {
  const w = 274/items.length
  return repeat(items.length,i=><g transform={`translate(${19+i*w} 67)`}>
    <path d={`M0 0H${w-10} l${closed && i===items.length-1?0:14} 23 L${w-10} 46H0 l${i===0?0:14} -23Z`} fill={tint(i)}/>
    {word(items[i], w/2,23,w-23,colorOn(tint(i)))}
  </g>)
}

function ListArt({type,items:a}) {
  const rows = draw => repeat(3,i=>draw(i,42+48*i))
  switch(type) {
    case 'hex': return repeat(4,i=><g transform={`translate(${64+i*64} ${i%2?109:71})`}>
      <path d="M-40 0l20-35h40l20 35-20 35h-40Z" fill={tint(i)}/>{word(a[i],0,0,52,colorOn(tint(i)))}</g>)
    case 'blocks': return repeat(4,i=>box(a[i],95+i%2*130,59+Math.floor(i/2)*62,124,56,tint(i)))
    case 'descending': return repeat(4,i=><g>
      {box(null,64+64*i,90+9*i,58,138-18*i,tint(i))}
      {repeat(Array.from(a[i]).length,j=>word(Array.from(a[i])[j],64+64*i,90+9*i+(j-(Array.from(a[i]).length-1)/2)*13,45,colorOn(tint(i)),12))}
    </g>)
    case 'grouped': case 'bullet-columns': case 'pros': case 'square-list':
      return repeat(2,i=>{
        const x=92+136*i, fill=i?sun:ocean
        return <>{box(null,x,91,128,128,mist)}
          {type==='pros' ? dot(i?'−':'+',x,34,16,fill) : box(null,x,47,128,type==='grouped'?40:5,fill)}
          {word(a[3*i],x,type==='pros'?67:type==='grouped'?47:32,106,type==='grouped'?colorOn(fill):ink)}
          {repeat(2,j=>{
            const name=a[3*i+j+1], y=(type==='pros'?99:88)+j*33
            if(type==='grouped')return box(name,x,y,110,28,paper)
            return <>{type==='square-list'?box(null,x-44,y,12,12,fill,1):dot('',x-44,y,4,fill)}{word(name,x+3,y,78)}</>
          })}</>
      })
    case 'tier-list':case 'braces': return repeat(2,i=>{
      const y=52+i*76
      return <>{box(a[3*i],73,y,86,46,i?sun:ocean)}
        {type==='braces'?line(`M147 ${y-32}q-13 0-13 16t-11 16q11 0 11 16t13 16`):line(`M116 ${y}h18v-17h20m-20 17v17h20`)}
        {repeat(2,j=>box(a[i*3+j+1],216,y-17+j*34,124,30,mist))}</>
    })
    case 'ruled':return rows((i,y)=><>{line(`M30 ${y+21}h260`,1)}{word(a[2*i],75,y,82,ocean)}{word(a[2*i+1],206,y,145)}</>)
    case 'pyramid-list':return <><path d="M14 163L160 10 306 163Z" fill={sky}/>{rows((i,y)=>box(a[i],160,y,145,35,i===0?ocean:paper))}</>
    case 'reverse':return <>{banner(a[0],139,58,215,37,ocean)}{banner('',181,122,215,37,sun,180)}{word(a[1],186,122,140)}</>
    case 'stacked':case 'tabs': case 'circle-list':case 'down-chevron':return rows((i,y)=>{
      const fill=tint(i), title=a[i*2], detail=a[i*2+1]
      if(type==='tabs')return <>{box(detail,193,y,182,41,mist)}{box(title,72,y,78,33,fill)}</>
      if(type==='circle-list')return <>{dot('',56,y,21,fill)}{word(title,111,y,60)}{dot('',167,y,7,fill)}{word(detail,231,y,100)}</>
      if(type==='stacked')return <>{box(detail,180,y,201,36,mist,18)}{dot(title,79,y,23,fill)}</>
      return <><path d={`M35 ${y-23}l40 9 40-9v37l-40 9-40-9Z`} fill={fill}/>{word(title,75,y,67,colorOn(fill))}{word(detail,202,y,150)}</>
    })
    case 'tier-table':case 'table-list':return <>{box(a[0],160,42,266,36,ocean)}
      {type==='tier-table'?<>{repeat(2,i=>box(a[1+i],92.5+135*i,86,131,40,sky))}{repeat(4,i=>box(a[i+3],59+67.5*i,132,63,42,i%2?mist:sun))}</>
        :repeat(4,i=>box(a[1+i],92+136*(i%2),87+45*Math.floor(i/2),130,40,i<2?sky:mist))}</>
    case 'target-list':return repeat(3,i=><>{dot('',95,90,68-i*20,tint(i))}{line(`M${95+i*4} ${30+i*25}H190`,1.5,ink)}{box(a[2-i],238,30+i*25,92,23,mist)}</>)
    case 'trapezoid':return repeat(3,i=><g transform={`translate(${30+86*i} 45)`}>
      <path d={i===1?'M-6 0H92L68 90H18Z':'M0 0H70L94 90H-24Z'} transform={i===0?'translate(6 0)':i===2?'translate(10 0)':undefined} fill={tint(i)}/>
      {word(a[i],49,45,57,colorOn(tint(i)))}</g>)
    case 'variable':return rows((i,y)=>{const w=54+a[i].length*27;return box(a[i],30+w/2,y,w,38,tint(i))})
    case 'vertical-box':return rows((i,y)=><>{box('',160,y,235,44,i===1?sky:mist)}{word(a[2*i],160,y-9,180,ocean,12)}{word(a[2*i+1],160,y+9,210,ink,13)}</>)
    case 'common-goal':return <>{banner('',80,92,134,50,sky,-90)}{word(a[0],80,66,53)}{rows((i,y)=>box(a[i+1],206,y,132,35,i===0?ocean:mist))}</>
    case 'curve-list':return <>{line('M74 22Q178 90 74 158',4,ocean)}
      {repeat(4,i=>{const x=i===0||i===3?84:120,y=30+40*i;return <>{dot('',x,y,13,tint(i))}{word(a[i],x+68,y,98)}</>})}</>
    default:return null
  }
}

function Gear({x,y,fill,value,angle}) {
  return <g>
    {repeat(10,i=><rect transform={`rotate(${i*36+angle} ${x} ${y})`} x={x-6} y={y-39} width="12" height="16" rx="2" fill={fill}/>)}
    {dot('',x,y,32,fill)}{dot(value,x,y,22,paper)}
  </g>
}

function ProcessArt({type,items:a}) {
  const three = draw => repeat(3,i=>draw(i,62+i*98))
  switch(type) {
    case 'detail':case 'phases':return three((i,x)=>{
      if (type==='phases'&&i===2) return dot(a[6],x,90,40,sun)
      return <>{box(a[i*3],x,52,85,33,ocean)}
        {repeat(2,j=>box(a[i*3+1+j],x,92+j*35,85,31,j===0?sky:mist))}
        {i!==2&&pointer(x+43,90,x+54,90)}</>
    })
    case 'growing':case 'pie-steps':return three((i,x)=><>
      {dot('',x,74,37,sky)}
      {type==='growing'?dot('',x,74,10+i*13,ocean):wedge(null,x,74,37,-90,10+120*i,ocean)}
      {word(a[i],x,137,81)}</>)
    case 'segments':return <>{banner('',160,90,286,68,sky)}{repeat(5,i=>box(a[i],45+54*i,90,50,54,i===4?ocean:paper,2))}</>
    case 'accent':case 'chevron-accent':return three((i,x)=><>
      {type==='accent'?<>{box(a[i*2+1],x,103,85,55,sky)}{dot(a[i*2],x,60,25,ocean)}{i<2&&pointer(x+43,105,x+54,105)}</>
        :<>{banner(a[i*2],x,69,92,35,tint(i))}{box(a[i*2+1],x-4,117,80,28,mist)}</>}
    </>)
    case 'alternate':return <>{pointer(23,90,297,90)}{repeat(4,i=>{
      const x=55+i*70,y=i%2?131:49
      return <>{line(`M${x} 90V${y}`)}{dot('',x,90,5,ocean)}{box(a[i],x,y,65,32,i%2?sun:ocean)}</>
    })}</>
    case 'ribbon':return <><path d="M41 35H245L278 65H94L278 116V144H73L43 114H221L41 64Z" fill={sky}/>
      {banner(a[0],163,49,229,38,ocean)}{banner('',157,131,229,38,sun,180)}{word(a[1],157,131,162)}</>
    case 'bend':case 'circle-bend':return <>
      {line('M244 49Q302 49 302 90T244 131',3)}{pointer(278,131,266,131)}
      {repeat(2,j=><>{pointer(86+j*98,49,122+j*98,49)}{pointer(136+j*98,131,101+j*98,131)}</>)}
      {repeat(6,i=>{const x=62+(i<3?i:5-i)*98,y=i<3?49:131
        return type==='bend'?box(a[i],x,y,69,39,tint(i)):dot(a[i],x,y,28,tint(i))})}
    </>
    case 'chevron':case 'closed':return chevrons(a,type==='closed')
    case 'bubble-line':return <>{line('M25 90H295',4)}{repeat(5,i=><>
      {dot('',40+i*60,90,i%2?9:18,i%2?sun:ocean)}{word(a[i],40+i*60,i%2?124:50,56)}</>)}</>
    case 'one-arrow':return <>{banner('',160,90,286,59,ocean)}{three((i,x)=>word(a[i],x-4,90,73,paper))}</>
    case 'converge':case 'diverge':return <>{dot(a[0],160,90,30,ocean)}{repeat(4,i=>{
      const dx=i%2?1:-1,dy=i<2?-1:1
      const from=[160+dx*72,90+dy*37],to=[160+dx*31,90+dy*16]
      return <>{type==='converge'?pointer(...from,...to):pointer(...to,...from)}{box(a[i+1],160+dx*104,90+dy*54,74,34,i<2?sky:sun)}</>})}</>
    case 'merge-text':return <>{repeat(3,i=><>{box(a[i],68,41+49*i,93,35,sky)}{pointer(119,41+49*i,197,90+(i-1)*9)}</>)}{box(a[3],250,90,95,60,ocean)}</>
    case 'decline':return <>{banner('',160,90,247,26,sky,22)}{three((i,x)=>box(a[i],x,50+40*i,76,32,i===2?ocean:paper))}</>
    case 'equation':return <>{three((i,x)=>box(a[i],x,90,73,52,tint(i)))}{word('+',111,90,20)}{word('=',209,90,20)}</>
    case 'gears':return <>{repeat(3,i=><Gear x={94+i*66} y={i===1?102:77} fill={tint(i)} value={a[i]} angle={i===1?18:0}/>)}</>
    case 'growing-arrows':return repeat(3,i=>{
      const step=2-i
      return banner(a[step],65+step*94,90,112,30+step*22,tint(step))
    })
    case 'linked':return <>{three((i,x)=>box(a[i],x,90,96,56,tint(i)))}
      {repeat(2,i=><circle cx={111+98*i} cy="90" r="11" fill={tint(i)} stroke={paper} strokeWidth="2"/>)}</>
    case 'opposing':return <>{banner('',87,90,132,51,sun,180)}{word(a[0],93,90,91)}{banner(a[1],233,90,132,51,ocean)}</>
    case 'process-arrows':return <>{repeat(2,i=>banner(a[2*i+1],101+118*i,90,71,24,sky))}
      {repeat(3,i=>dot(a[2*i],42+i*118,90,26,ocean))}</>
    case 'scatter':return <>{repeat(3,i=>dot(a[i],[37,88,44][i],[44,84,133][i],24,tint(i)))}
      {pointer(110,90,135,90)}{box(a[3],165,90,55,43,sky)}{pointer(195,90,220,90)}{dot(a[4],258,90,34,ocean)}</>
    case 'stagger':return <>{repeat(3,i=>pointer(i%2?190:130,35+i*37,i%2?130:190,72+i*37))}
      {repeat(4,i=>box(a[i],i%2?232:88,35+i*37,85,30,i%2?sky:ocean))}</>
    case 'step-down':case 'step-up':return three((i,x)=>{
      const step=type==='step-up'?i:2-i,h=42+38*step
      return box(a[i],x,152-h/2,95,h,tint(step),2)
    })
    case 'substep':return <>{pointer(38,90,283,90)}{repeat(5,i=>dot(a[i],44+58*i,90,i%2?17:29,i%2?sun:ocean))}</>
    case 'pipe':return <>{line('M33 86H287',19,sky)}{three((i,x)=><>{dot('',x,86,9,ocean)}{word(a[i*2],x,50)}{word(a[i*2+1],x,122,78,ink,12)}</>)}</>
    case 'rising':return <><path fill={sky} d="M105 163V58H70L160 10 250 58H215V163Z"/>{three(i=>word(a[i],160,47+46*i,77))}</>
    case 'vertical-eq':return <>{box(a[0],160,27,103,30,sky)}{word('+',160,54)}{box(a[1],160,81,103,30,sky)}{pointer(160,103,160,126)}{box(a[2],160,145,103,32,ocean)}</>
    case 'vertical-flow':return <>{three(i=>box(a[i],160,33+i*57,134,35,tint(i)))}{repeat(2,i=>pointer(160,53+i*57,160,70+i*57))}</>
    default:return null
  }
}

function orbitPoint(index, count, rx, ry) {
  const theta = index * 2 * Math.PI / count - Math.PI / 2
  return [160 + rx * Math.cos(theta), 90 + ry * Math.sin(theta)]
}

function CycleArt({type, items:a}) {
  if (type === 'basic-pie') return repeat(3,i=>wedge(a[i],160,90,74,120*i-90,120*i+30,tint(i)))
  if (type === 'ring' || type === 'cycle-matrix') {
    const center = type === 'cycle-matrix'
    return <>
      {repeat(4,i=>wedge(a[i+Number(center)],160,90,78,i*90,(i+1)*90,tint(i)))}
      {dot(center ? a[0] : '',160,90,center?24:19,paper)}
      {repeat(4,i=><g transform={`rotate(${i*90} 160 90)`}>
        <path d="M153 17l12 11-12 11Z" fill={paper}/>
      </g>)}
    </>
  }
  if (type === 'continuous') return <>
    {repeat(3,i=><g transform={`rotate(${i*120} 160 90)`}>
      <path d="M160 32 A58 58 0 0 1 213 114" fill="none" stroke={tint(i)} strokeWidth="29"/>
      <path d="M192 103L235 118 201 135Z" fill={tint(i)}/></g>)}
    {repeat(3,i=>box(a[i],...orbitPoint(i,3,100,58),61,25,paper,12))}
  </>
  const radial = ['radial','out-radial','in-radial','cluster','orbit','radial-venn','circle-relation'].includes(type)
  const arrows = type === 'out-radial' || type === 'in-radial'
  const linked = ['basic-cycle','block-cycle','multi-cycle','text-cycle','orbit'].includes(type)
  const count = a.length - Number(radial)
  const compact = type==='cluster' || type==='radial-venn'
  const rx = compact ? 54 : 101
  const ry = compact ? 47 : 58
  return <>
    {['undirected','orbit','circle-relation'].includes(type) && <ellipse cx="160" cy="90" rx={rx} ry={ry} fill="none" stroke={sky} strokeWidth="7"/>}
    {linked && repeat(count,i=>{
      const [x,y]=orbitPoint(i,count,rx,ry), [u,v]=orbitPoint(i+1,count,rx,ry)
      const pad = type==='block-cycle' ? .32 : .26
      return pointer(x+(u-x)*pad,y+(v-y)*pad,u+(x-u)*pad,v+(y-v)*pad,type==='multi-cycle')
    })}
    {radial && !compact && type!=='orbit' && repeat(count,i=>{
      const from=orbitPoint(i,count,34,26), to=orbitPoint(i,count,74,34)
      if(arrows) return type==='out-radial'?pointer(...from,...to):pointer(...to,...from)
      return line(`M160 90L${orbitPoint(i,count,rx,ry)}`)
    })}
    {repeat(count,i=>{
      const [x,y] = orbitPoint(i,count,rx,ry)
      const label=a[i+Number(radial)]
      if(type==='text-cycle')return word(label,x,y,68,ocean,16)
      if(type==='block-cycle')return box(label,x,y,66,33,tint(i))
      if(type==='radial-venn')return <g><circle cx={x} cy={y} r="34" fill={tint(i)} fillOpacity=".72"/>{word(label,x,y,46)}</g>
      return dot(label,x,y,compact?24:22,type==='undirected'?sky:tint(i))
    })}
    {radial && dot(a[0],160,90,type==='out-radial'?17:24,type==='radial-venn'?paper:ink)}
  </>
}

function HierarchyArt({type,items:a}) {
  if (type==='layers') return repeat(4,i=><g transform={`translate(0 ${34+i*37})`}>
    <path d="M49-13h199l22 9v19H71L49 6Z" fill={tint(i)}/>
    <path d="M49-13h199l22 9H71Z" fill={paper} opacity=".24"/>{word(a[i],165,5,158,colorOn(tint(i)))}</g>)
  if (type==='half-org'||type==='name-org') return <>
    {line('M160 61V80H60V106M160 80H260V106')}{type==='half-org'&&line('M160 80V106')}
    {type==='half-org'?repeat(4,i=>{
      const x=i?60+(i-1)*100:160,y=i?132:56
      return <><path d={`M${x-43} ${y+5}a43 43 0 0 1 86 0Z`} fill={tint(i)}/>{word(a[i],x,y-10,65,colorOn(tint(i)))}</>
    }):<>{box(a[0],160,33,105,28,ocean)}{box(a[1],160,57,105,22,sky)}
      {repeat(2,i=><>{box(a[2+i*2],60+i*200,117,100,28,ocean)}{box(a[3+i*2],60+i*200,141,100,22,sky)}</>)}</>}
  </>
  if(type==='vertical-tree')return <>
    {line('M160 34V57H90V75M160 57H230V75M90 88V114H55V133M90 114H125V133M230 88V114H195V133M230 114H265V133')}
    {box(a[0],160,31,90,31,ocean)}{repeat(2,i=>box(a[i+1],90+140*i,86,108,32,sky))}
    {repeat(4,i=>box(a[3+i],55+i*70,144,64,30,i%2?mist:sun))}
  </>
  if(type==='top-head' || type==='side-head')return <g>
    {type==='top-head'?<>
      {line('M195 42V65H127V131M195 65H263V131')}
      {repeat(3,i=>box(a[i],45,37+i*53,62,35,mist))}
      {box(a[3],195,37,113,35,ocean)}{repeat(2,i=><>{box(a[i+4],127+i*136,90,100,35,sky)}{box(a[i+6],127+i*136,143,100,35,sun)}</>)}
    </>:<>
      {line('M67 104H108V72H270M108 104V136H270')}
      {repeat(3,i=>box(a[i],59+101*i,29,89,28,mist))}
      {box(a[3],59,104,83,36,ocean)}{repeat(2,i=><>{box(a[i+4],160,72+i*64,76,36,sky)}{box(a[i+6],261,72+i*64,76,36,sun)}</>)}
    </>}
  </g>
  const tall=type==='multi-head'
  return <>{line('M51 90H91V51H200V32H237M200 51V70H237M91 90V129H200V110H237M200 129V148H237')}
    {tall?<>{box(null,51,90,45,140,ocean)}
      {repeat(Array.from(a[0]).length,i=>word(Array.from(a[0])[i],51,90+(i-(Array.from(a[0]).length-1)/2)*16,36,paper))}</>:box(a[0],51,90,70,37,ocean)}
    {repeat(2,i=>box(a[i+1],144,51+i*78,84,38,sky))}
    {repeat(4,i=>box(a[i+3],258,32+38*i,80,29,i%2?mist:sun))}
  </>
}

function RelationArt({type,items:a}) {
  switch(type) {
    case 'balance':return <>
      {line('M43 92H277M70 94L32 132H108L70 94M250 94L212 132H288L250 94',2)}
      <path d="M136 147H184L160 87Z" fill={ocean}/>
      {repeat(2,i=><>{box(a[i],70+180*i,62,100,39,i?sky:sun)}{dot('',70+180*i,92,5,ocean)}</>)}
    </>
    case 'target':case 'nest':case 'stack-venn':return <NestedCircles type={type} items={a}/>
    case 'chain-venn':return repeat(4,i=><>
      <circle cx={67+62*i} cy="90" r="46" fill={i%2?sky:sun} fillOpacity=".72" stroke={ocean}/>
      {word(a[i],67+i*62,90,35)}
    </>)
    case 'counter':return <>{banner(a[0],164,58,228,30,ocean)}{banner('',156,122,228,30,sun,180)}{word(a[1],165,122,161)}</>
    case 'opposite':return repeat(2,i=><>
      {banner('',86+148*i,42,139,30,i?sun:ocean,i*180)}
      {word(a[i*3],83+154*i,42,105,i?ink:paper)}
      {repeat(2,j=>box(a[i*3+1+j],86+i*148,91+j*38,122,31,mist))}
    </>)
    case 'title-matrix':return <>
      {repeat(4,i=>box(a[i+1],97+i%2*126,56+68*Math.floor(i/2),121,63,tint(i)))}
      {box(a[0],160,90,75,36,paper,18)}
    </>
    case 'pyramid':case 'inverted':return repeat(3,i=>{
      const upside=type==='inverted', level=upside?2-i:i
      const top=upside?level+1:level,bottom=upside?level:level+1
      return <g transform={`translate(160 ${12+i*53})`}>
        <path d={`M${-46*top} 0H${46*top}L${46*bottom} 50H${-46*bottom}Z`} fill={tint(level)}/>
        {word(a[i],0,level===0?(upside?17:33):25,level===0?42:105,colorOn(tint(level)))}
      </g>
    })
    case 'triangles':return repeat(4,i=>{
      const x=[160,79,160,241][i], y=i===0?14:91
      return <g transform={`translate(${x} ${y})`}>
        <path d={i===2?'M-77 0H77L0 74Z':'M0 0L77 74H-77Z'} fill={tint(i)}/>
        {word(a[i],0,i===2?24:50,66,colorOn(tint(i)))}
      </g>
    })
    default:return null
  }
}

function NestedCircles({type,items}) {
  const stacked=type==='stack-venn', nested=type==='nest'
  return repeat(3,i=>{
    const x=nested?137+i*23:160, y=stacked?90+i*24:90
    const r=75-i*24, label=items[stacked?2-i:i]
    const tx=x-(nested&&i<2?r-22:0)
    const ty=y-(nested||i===2?0:r-(stacked?21:12))
    return <>{dot('',x,y,r,tint(i))}{word(label,tx,ty,40,colorOn(tint(i)),12)}</>
  })
}

function downloadDrawing(svg, name) {
  const copy=svg.cloneNode(true)
  copy.setAttribute('width','1280')
  copy.setAttribute('height','720')
  copy.removeAttribute('class')
  const xml=new XMLSerializer().serializeToString(copy)
  const url=URL.createObjectURL(new Blob([xml],{type:'image/svg+xml;charset=utf-8'}))
  const link=document.createElement('a')
  link.download=name+'.svg'
  link.href=url
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(()=>URL.revokeObjectURL(url),1000)
}

const layouts = { list:ListArt, process:ProcessArt, cycle:CycleArt, hierarchy:HierarchyArt }
const processListKeys = new Set(['detail','growing','pie-steps','segments'])
const radialKeys = new Set(['circle-relation','in-radial'])
function Diagram({term,live}) {
  const [items,setItems]=useState(term.items)
  const [editing,setEditing]=useState(false)
  const drawing=useRef(null)
  const type=term.id.slice('smart-'.length)
  const section = processListKeys.has(type) ? 'process' : radialKeys.has(type) ? 'cycle' : term.section
  const Art=layouts[section] || RelationArt
  return <div className={'smart-sheet'+(live?' smart-live':'')}>
    <svg className="smart-drawing" viewBox="0 0 320 180" ref={drawing} xmlns="http://www.w3.org/2000/svg" fontFamily="Pretendard, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
      role={live?'img':undefined} aria-hidden={!live} aria-label={term.name+' · '+items.join(', ')}>
      <Art type={type} items={items}/>
    </svg>
    {live && <>
      <div className="smart-tools">
        <button type="button" aria-expanded={editing} onClick={()=>setEditing(!editing)}><PencilLine size={15}/>{editing?'편집 닫기':'문구 편집'}</button>
        <button type="button" onClick={()=>downloadDrawing(drawing.current,term.name)}><Download size={15}/>SVG 저장</button>
      </div>
      {editing && <div className="smart-editor">
        <div className="smart-fields">{items.map((s,i)=><input key={i} aria-label={`문구 ${i+1} · ${term.items[i]}`} value={s} maxLength={8} placeholder={term.items[i]}
          onChange={e=>setItems(items.map((value,j)=>i===j?e.target.value:value))}/>)}</div>
        <div className="smart-editor-footer"><span>문구당 최대 8자</span>
          <button type="button" onClick={()=>setItems(term.items)}><RotateCcw size={13}/>예시 복원</button></div>
      </div>}
    </>}
  </div>
}
export default function SmartExamples({kind,live=false}) {
  const term=templates.get(kind)
  return term?<Diagram key={kind} term={term} live={live}/>:null
}
