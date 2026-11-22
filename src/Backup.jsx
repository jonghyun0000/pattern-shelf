import React, { useRef, useState } from 'react'
import { Download, Upload } from 'lucide-react'
import { parseLibrary, readLibrary } from './library.js'
import './forms.css'

export default function Backup({ library, onMerge, notify }) {
  const input = useRef(null)
  const [busy, setBusy] = useState(false)
  const [feedback, setFeedback] = useState(null)

  function download() {
    const blob = new Blob([JSON.stringify(library, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    const now = new Date()
    const day = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-')
    link.href = url
    link.download = 'pattern-shelf-' + day + '.json'
    document.body.append(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1500)
    notify?.('백업 파일 다운로드를 시작했어요.')
  }

  async function restore(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setFeedback(null)
    setBusy(true)
    try {
      const incoming = parseLibrary(await file.text())
      const current = readLibrary()
      const existingIds = new Set(current.custom.map(term => term.id))
      const existingBookmarks = new Set(current.saved)
      const addedTerms = incoming.custom.filter(term => !existingIds.has(term.id)).length
      const addedBookmarks = incoming.saved.filter(id => !existingBookmarks.has(id)).length
      const overlaps = incoming.custom.length - addedTerms
      if (onMerge(incoming) === false) {
        setFeedback({ error: true, text: '가져오지 못했어요. 브라우저 저장 공간을 확인한 뒤 다시 시도해 주세요.' })
        return
      }
      const message = '내 용어 ' + addedTerms + '개와 북마크 ' + addedBookmarks + '개를 추가했어요.'
      setFeedback({ error: false, text: message + (overlaps ? ' 중복 용어 ' + overlaps + '개는 기존 내용을 유지했어요.' : '') })
    } catch (error) {
      const message = error instanceof SyntaxError ? 'JSON을 읽을 수 없어요. 패턴서가에서 내보낸 백업 파일을 골라 주세요.' : error.message
      setFeedback({ error: true, text: message })
    } finally {
      setBusy(false)
    }
  }

  return <div className="sf-backup">
    <p className="sf-intro">이 브라우저에 저장한 내 용어와 북마크를 JSON 파일로 옮길 수 있어요.</p>
    <section className="sf-backup-section">
      <h3><Download size={18} aria-hidden="true"/> 내보내기</h3>
      <p>내 용어 <strong>{library.custom.length}개</strong>와 북마크 <strong>{library.saved.length}개</strong>를 파일 하나에 저장해요.</p>
      <button type="button" className="sf-button sf-primary" onClick={download}>백업 파일 다운로드</button>
    </section>
    <section className="sf-backup-section">
      <h3><Upload size={18} aria-hidden="true"/> 가져오기</h3>
      <p>백업을 현재 서가에 합칩니다. 같은 ID의 용어는 현재 브라우저에 저장된 내용을 유지해요.</p>
      <button type="button" className="sf-button" disabled={busy} onClick={() => input.current?.click()}>
        {busy ? '파일 읽는 중…' : '백업 파일 선택'}
      </button>
      <input ref={input} hidden type="file" accept=".json,application/json" onChange={restore}/>
      <div aria-live="polite">
        {feedback && <p className={'sf-feedback ' + (feedback.error ? 'sf-failure' : 'sf-success')}>{feedback.text}</p>}
      </div>
    </section>
  </div>
}
