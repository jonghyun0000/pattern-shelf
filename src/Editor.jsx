import SlideGroupOptions from './SlideGroupOptions.jsx'
import React, { useId, useRef, useState } from 'react'
import { ChevronDown, ImagePlus, Image as ImageIcon, Save, Trash2 } from 'lucide-react'
import { makeThumbnail, personalCategories } from './library.js'
import { fieldOf, fields as dictionaryFields, fieldGroups, terms } from './terms.js'
import './forms.css'

const initialFields = {
  name: '', en: '', category: '개발 개념', group: '', kind: 'note',
  description: '', usage: '', prompt: '', image: '',
}

export default function Editor({ term, onSave, onCancel }) {
  const [fields, setFields] = useState(() => ({ ...initialFields, ...term }))
  const [exampleField,chooseExample]=useState(()=>fieldOf(terms.find(t=>t.id===term?.kind)||{category:''}))
  const [errors, setErrors] = useState({})
  const [imageError, setImageError] = useState('')
  const [processing, setProcessing] = useState(false)
  const [saveError, setSaveError] = useState('')
  const fileInput = useRef(null)
  const imageRequest = useRef(0)
  const formId = useId()

  function update(key, value) {
    setFields(current => ({ ...current, [key]: value }))
    setErrors(current => ({ ...current, [key]: '' }))
    setSaveError('')
  }

  async function selectImage(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    const request = ++imageRequest.current
    setImageError('')
    setProcessing(true)
    try {
      const thumbnail = await makeThumbnail(file)
      if (request === imageRequest.current) update('image', thumbnail)
    } catch (error) {
      if (request === imageRequest.current) {
        setImageError(error instanceof DOMException ? '이미지를 읽을 수 없어요. 다른 파일을 골라 주세요.' : error.message)
      }
    } finally {
      if (request === imageRequest.current) setProcessing(false)
    }
  }

  function submit(event) {
    event.preventDefault()
    if (processing) return
    const missing = {}
    if (!fields.name.trim()) missing.name = '용어 이름을 입력해 주세요.'
    if (!fields.description.trim()) missing.description = '이 용어의 뜻을 간단히 적어 주세요.'
    setErrors(missing)
    const firstMissing = Object.keys(missing)[0]
    if (firstMissing) {
      event.currentTarget.elements.namedItem(firstMissing)?.focus()
      return
    }
    const item = {
      id: term?.id || 'user-' + crypto.randomUUID(), kind: fields.kind, name: fields.name.trim(),
      en: fields.en.trim(), category: fields.category, description: fields.description.trim(),
      usage: fields.usage.trim(), prompt: fields.prompt.trim(), keywords: [], image: fields.image,
    }
    if (fieldGroups.get(fields.category)?.includes(fields.group)) item.group = fields.group
    if (onSave(item) === false) setSaveError('저장하지 못했어요. 브라우저 저장 공간을 확인한 뒤 다시 시도해 주세요.')
  }

  function textField(key, label, placeholder, maxLength, options = {}) {
    const id = formId + key
    const control = {
      id, name: key, placeholder, maxLength, value: fields[key], required: !!options.required,
      onChange: event => update(key, event.target.value), 'aria-invalid': !!errors[key],
      'aria-describedby': errors[key] ? id + '-error' : undefined,
    }
    return <div className="sf-field">
      <label htmlFor={id}>{label}{options.required && <span className="sf-required" aria-hidden="true"> *</span>}</label>
      {options.rows ? <textarea {...control} rows={options.rows}/> : <input {...control} type="text"/>}
      {errors[key] && <small id={id + '-error'} className="sf-error">{errors[key]}</small>}
    </div>
  }

  return <form className="sf-editor" onSubmit={submit} noValidate>
    <div className="sf-pair">
      {textField('name', '용어 이름', '예: 디바운스', 80, { required: true })}
      {textField('en', '영문 이름', '예: Debounce', 100)}
    </div>
    {textField('description', '한 줄 정의', '어떤 기능인지 내 말로 적어 보세요.', 1500, { required: true, rows: 2 })}
    <div className="sf-pair">
      <div className="sf-field">
        <label htmlFor={formId + 'category'}>카테고리</label>
        <div className="sf-select"><select id={formId + 'category'} value={fields.category}
          onChange={e => update('category', e.target.value)}>
          {personalCategories.map(category => <option key={category}>{category}</option>)}
        </select><ChevronDown size={16} aria-hidden="true"/></div>
      </div>
      <div className="sf-field">
        <label htmlFor={formId + 'exampleField'}>예시 유형</label>
        <div className="sf-select"><select id={formId+'exampleField'} aria-label="예시 분야"  value={exampleField} onChange={e=>{chooseExample(e.target.value);update('kind','note')}}>
          <option value="">기본 용어 카드</option>
          {dictionaryFields.map(field=><option key={field}>{field}</option>)}
        </select><ChevronDown size={16} aria-hidden="true"/></div>
        {exampleField&&<div className="sf-select"><select aria-label="예시 선택" id={formId + 'kind'} value={fields.kind}
          onChange={e => update('kind', e.target.value)}>
          <option value="note">기본 용어 카드</option>
          {[exampleField].map(field => <optgroup key={field} label={field}>
            {terms.filter(item => fieldOf(item) === field).map(item => <option key={item.kind} value={item.kind}>{item.name}</option>)}
          </optgroup>)}
        </select><ChevronDown size={16} aria-hidden="true"/></div>}
      </div>
    </div>
    {fieldGroups.has(fields.category) && <div className="sf-field">
      <label htmlFor={formId + 'group'}>{fields.category} 분류</label>
      <div className="sf-select"><select id={formId + 'group'} value={fields.group} onChange={e => update('group', e.target.value)}>
        <option value="">분류 선택 (선택 사항)</option>
        <SlideGroupOptions field={fields.category}/>
      </select><ChevronDown size={16} aria-hidden="true"/></div>
    </div>}
    <div className="sf-field">
      <span className="sf-label">예시 이미지</span>
      <div className="sf-image-box">
        {fields.image ? <img className="sf-thumbnail" src={fields.image} alt="등록할 예시"/>
          : <span className="sf-image-icon"><ImageIcon size={22} aria-hidden="true"/></span>}
        <div className="sf-image-actions">
          <button type="button" className="sf-button sf-small" disabled={processing} onClick={() => fileInput.current?.click()}>
            <ImagePlus size={15} aria-hidden="true"/>{processing ? '이미지 처리 중…' : fields.image ? '이미지 변경' : '이미지 선택'}
          </button>
          {fields.image && <button className="sf-button sf-small" type="button" disabled={processing}
            onClick={() => { update('image', ''); setImageError('') }}><Trash2 size={14} aria-hidden="true"/>제거</button>}
          <span className="sf-image-hint">PNG, JPG, WebP · 최대 10MB</span>
        </div>
        <input ref={fileInput} hidden type="file" accept="image/png,image/jpeg,image/webp" onChange={selectImage}/>
      </div>
      {imageError && <small className="sf-error" role="alert">{imageError}</small>}
    </div>
    <details className="sf-more" open={term?.usage || term?.prompt ? true : undefined}>
      <summary>사용 상황과 AI 요청 예문 <ChevronDown size={16} aria-hidden="true"/></summary>
      <div className="sf-more-body">
        {textField('usage', '사용 상황', '언제 사용하면 좋은가요?', 1500, { rows: 2 })}
        {textField('prompt', 'AI 요청 예문', '이 용어를 활용해 AI에 요청할 내용을 적어 보세요.', 2500, { rows: 3 })}
      </div>
    </details>
    {saveError && <p className="sf-error" role="alert">{saveError}</p>}
    <div className="sf-footer">
      <button className="sf-button" type="button" onClick={onCancel}>취소</button>
      <button className="sf-button sf-primary" type="submit" disabled={processing}><Save size={16} aria-hidden="true"/>{term ? '변경 저장' : '용어 저장'}</button>
    </div>
  </form>
}
