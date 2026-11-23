import { categories, slideGroups, terms } from './terms.js'

export const personalCategories = [...categories, '개발 개념']
const storageKey = 'pattern-shelf.library.v1'
const builtInIds = new Set(terms.map(term => term.id))
const demoKinds = new Set(['note', ...terms.map(term => term.kind)])
const blank = () => ({ version: 1, custom: [], saved: [] })
const isString = (value, max) => typeof value === 'string' && value.length <= max
const isUserId = value => typeof value === 'string' && /^user-[a-z0-9-]{1,80}$/i.test(value)
const validImage = value => !value || (typeof value === 'string' && value.length <= 1000000 && /^data:image\/(?:png|jpeg|webp);base64,[a-z0-9+/]+=*$/i.test(value))

export function parseLibrary(text) {
  const value = JSON.parse(text)
  if (value?.version !== 1 || !Array.isArray(value.custom) || !Array.isArray(value.saved)) throw new Error('패턴서가에서 내보낸 백업 파일을 선택해 주세요.')
  const ids = new Set()
  const custom = value.custom.map(item => {
    if (!item || !isUserId(item.id) || ids.has(item.id) || !demoKinds.has(item.kind) ||
        !isString(item.name, 80) || !item.name.trim() || !isString(item.en, 100) ||
        !personalCategories.includes(item.category) || !isString(item.description, 1500) || !item.description.trim() ||
        !isString(item.usage, 1500) || !isString(item.prompt, 2500) || !validImage(item.image)) {
      throw new Error('백업 안에 읽을 수 없는 용어가 있어요. 파일을 확인해 주세요.')
    }
    ids.add(item.id)
    const group = item.category === 'PPT 디자인' && slideGroups.includes(item.group) ? {group: item.group} : {}
    return { ...group, id: item.id, kind: item.kind, name: item.name.trim(), en: item.en.trim(), category: item.category,
      description: item.description.trim(), usage: item.usage.trim(), prompt: item.prompt.trim(), keywords: [], image: item.image || '' }
  })
  const saved = [...new Set(value.saved)].filter(id => builtInIds.has(id) || ids.has(id))
  return { version: 1, custom, saved }
}

export function readLibrary() {
  const raw = localStorage.getItem(storageKey)
  return raw ? parseLibrary(raw) : blank()
}

export function initialLibrary() {
  try { return readLibrary() } catch { return blank() }
}

export function changeLibrary(transform) {
  const next = transform(readLibrary())
  localStorage.setItem(storageKey, JSON.stringify(next))
  return next
}

export function subscribeLibrary(listener) {
  const update = e => { if (e.key === storageKey || !e.key) listener(initialLibrary()) }
  window.addEventListener('storage', update)
  return () => window.removeEventListener('storage', update)
}

export function mergeLibrary(current, incoming) {
  const existing = new Set(current.custom.map(term => term.id))
  return {
    version: 1,
    custom: [...incoming.custom.filter(term => !existing.has(term.id)), ...current.custom],
    saved: [...new Set([...current.saved, ...incoming.saved])]
  }
}

export async function makeThumbnail(file) {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 10 * 1024 * 1024) throw new Error('10MB 이하의 PNG, JPG, WebP 이미지를 골라 주세요.')
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    const scale = Math.min(1, 960 / Math.max(img.naturalWidth, img.naturalHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale))
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale))
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
    const image = canvas.toDataURL('image/jpeg', 0.8)
    if (!validImage(image)) throw new Error('조금 더 작은 이미지를 골라 주세요.')
    return image
  } finally { URL.revokeObjectURL(url) }
}
