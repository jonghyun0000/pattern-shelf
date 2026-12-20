import React, {useRef, useState} from 'react'
import {
  House, ArrowLeft, ArrowUpRight, ChevronDown, PanelLeft, Compass, MapPin,
  Route, ExternalLink, Maximize, Search, Funnel, SlidersHorizontal, ArrowDownWideNarrow,
  ListOrdered, LayoutGrid, Bookmark, Tags, Pin, History, FolderOpen,
  FilePlus, Files, FileText, FileSpreadsheet, Paperclip, Save, Archive,
  Download, Upload, Pencil, Eraser, Scissors, Copy, ClipboardPaste,
  Undo2, Redo2, RemoveFormatting, Highlighter, Trash2, Crop, RotateCw,
  SquareCenterlineDashedHorizontal, Palette, Pipette, Layers, PenTool, ScanLine, ImagePlus,
  WandSparkles, Mail, Send, Inbox, MessageCircle, MessagesSquare, AtSign,
  UserPlus, Users, Phone, Share2, CircleCheck, CircleX, TriangleAlert,
  Info, CircleQuestionMark, Bell, BellOff, AlarmClock, CalendarCheck, Hourglass,
  Play, Pause, SkipForward, Rewind, Repeat, Shuffle, VolumeX,
  MicOff, Captions, PictureInPicture, ShoppingCart, ShoppingBag, Package, Truck,
  Store, Ticket, Barcode, CreditCard, Receipt, Gift, Presentation,
  Projector, ChartColumn, ChartLine, ChartPie, TrendingUp, Target, Lightbulb,
  Flag, Trophy
} from 'lucide-react'
import {pictTerms} from './pict-terms.js'
import notice from './lucide-license.txt?raw'
import './workbench.css'

const icons = {
  House, ArrowLeft, ArrowUpRight, ChevronDown, PanelLeft, Compass, MapPin,
  Route, ExternalLink, Maximize, Search, Funnel, SlidersHorizontal, ArrowDownWideNarrow,
  ListOrdered, LayoutGrid, Bookmark, Tags, Pin, History, FolderOpen,
  FilePlus, Files, FileText, FileSpreadsheet, Paperclip, Save, Archive,
  Download, Upload, Pencil, Eraser, Scissors, Copy, ClipboardPaste,
  Undo2, Redo2, RemoveFormatting, Highlighter, Trash2, Crop, RotateCw,
  SquareCenterlineDashedHorizontal, Palette, Pipette, Layers, PenTool, ScanLine, ImagePlus,
  WandSparkles, Mail, Send, Inbox, MessageCircle, MessagesSquare, AtSign,
  UserPlus, Users, Phone, Share2, CircleCheck, CircleX, TriangleAlert,
  Info, CircleQuestionMark, Bell, BellOff, AlarmClock, CalendarCheck, Hourglass,
  Play, Pause, SkipForward, Rewind, Repeat, Shuffle, VolumeX,
  MicOff, Captions, PictureInPicture, ShoppingCart, ShoppingBag, Package, Truck,
  Store, Ticket, Barcode, CreditCard, Receipt, Gift, Presentation,
  Projector, ChartColumn, ChartLine, ChartPie, TrendingUp, Target, Lightbulb,
  Flag, Trophy
}

const terms = new Map(pictTerms.map(t => [t.kind, t]))
const swatches = ['#174f4b', '#25334a', '#b04532', '#6d4aab', '#1766bf']

function Control({term, Icon}) {
  const [size, setSize] = useState(64)
  const [stroke, setStroke] = useState(2)
  const [color, setColor] = useState(swatches[0])
  const [status, setStatus] = useState('')
  const image = useRef(null)
  function serialize() {
    const svg = image.current.cloneNode(true)
    svg.removeAttribute('class')
    svg.removeAttribute('aria-hidden')
    svg.setAttribute('role', 'img')
    svg.setAttribute('aria-label', term.label)
    const metadata = document.createElementNS('http://www.w3.org/2000/svg', 'metadata')
    metadata.textContent = term.source.url + '\n' + notice
    svg.append(metadata)
    return new XMLSerializer().serializeToString(svg)
  }
  function download() {
    const anchor = document.createElement('a')
    anchor.href = URL.createObjectURL(new Blob([serialize()], {type:'image/svg+xml'}))
    anchor.download = term.slug + '.svg'
    anchor.click()
    setTimeout(() => URL.revokeObjectURL(anchor.href), 3000)
    setStatus(term.slug + '.svg 저장 요청 완료')
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(serialize())
      setStatus('SVG 코드를 복사했습니다.')
    } catch { setStatus('복사가 차단됐습니다. SVG 저장을 이용하세요.') }
  }
  return <div className="shelf-lab pict-lab">
    <div className="pict-display">
      <Icon ref={image} size={size} strokeWidth={stroke} color={color}/>
      <span><Icon size={19} color={color} strokeWidth={stroke}/>{term.label}</span>
    </div>
    <div className="pict-swatches">{swatches.map(s =>
      <button key={s} aria-label={s + ' 선택'} style={{background:s}} onClick={() => setColor(s)} aria-pressed={s===color}/>)}
      <input type="color" value={color} onChange={e => setColor(e.target.value)} aria-label="사용자 지정 색상"/>
    </div>
    <label>크기<input type="range" min="16" max="96" step="4" value={size} onChange={e=>setSize(+e.target.value)}/><output>{size}px</output></label>
    <label>선 굵기<input type="range" min="1" max="3" step="0.25" value={stroke} onChange={e=>setStroke(+e.target.value)}/><output>{stroke}</output></label>
    <div className="shelf-actions"><button onClick={download}>SVG 저장</button><button onClick={copy}>코드 복사</button></div>
    <small role="status">{status || 'Lucide · ' + term.component + ' · ' + color.toUpperCase()}</small>
  </div>
}

export default function PictExamples({kind,live}) {
  const term = terms.get(kind)
  const Icon = icons[term.component]
  if (live) return <Control Icon={Icon} term={term}/>
  const color = swatches[term.slug.length % swatches.length]
  return <div className="pict-mini" style={{color}}>
    <div><Icon size="100%" strokeWidth={1.65}/></div><strong>{term.label}</strong>
  </div>
}
