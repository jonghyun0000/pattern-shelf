import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  terms, fields, fieldOf, fieldGroups, latestTerms, latest, editions, previous, second, third, matchesFilter, slideTopics
} from '../src/terms.js'
import {parseLibrary} from '../src/library.js'

const byId = new Map(terms.map(t => [t.id, t]))
const recent = new Set(latestTerms.map(t => t.id))
assert.equal(byId.size, terms.length, 'Duplicate term ID')
assert.equal(recent.size, latestTerms.length, 'Duplicate addition')
assert.equal(recent.size, 11767)
assert.equal(terms.length, 15944)

for (const t of terms) {
  const field = fieldOf(t)
  assert(fields.includes(field), t.id)
  assert(matchesFilter(t, field, '전체'), t.id)
  assert.equal(matchesFilter(t, latest, '전체'), recent.has(t.id))
  if (fieldGroups.has(field)) {
    assert(fieldGroups.get(field).includes(t.group), t.id + ' group')
    assert(matchesFilter(t, field, t.group), t.id)
  }
}

const normalize = text => text.normalize('NFKC').toLowerCase().replace(/[\s()·_-]/g, '')
for (const property of ['name','en']) {
  const existing = terms.filter(t => !recent.has(t.id))
  const names = new Set(existing.map(t => normalize(t[property])))
  for (const term of latestTerms) {
    const key = normalize(term[property])
    assert(key && !names.has(key), 'Duplicate ' + property + ' on ' + term.id)
    names.add(key)
  }
}

assert.equal(fields.length, 49)
assert.equal(editions.get(previous).length, 1000)
assert.equal(editions.get(second).length, 1000)
assert.equal(new Set([...editions.values()].flat().map(t=>t.id)).size,14767)
assert(editions.get(previous).every(t=>!recent.has(t.id)))
for (const term of [...editions.values()].flat()) {
  assert.equal(byId.get(term.id), term)
  assert.equal(term.kind, term.id)
  for (const key of ['name', 'en', 'description', 'usage', 'prompt']) assert(term[key].trim(), term.id + ' ' + key)
  assert(term.keywords.length && term.source.label && new URL(term.source.url).protocol === 'https:', term.id)
  if (term.colors) {
    assert(term.colors.every(c => /^#[A-F\d]{6}$/.test(c)), term.id)
    assert.equal(new Set(term.colors).size, term.colors.length)
  }
  if (term.id.startsWith('specimen-')) {
    for (const sample of [0,1]) {
      const svg = readFileSync(new URL('../public/type-samples/' + term.slug + '-' + sample + '.svg', import.meta.url),'utf8')
      assert(svg.includes('<path') && !svg.includes('NaN'), term.id)
    }
  }
  if (term.combo) {
    const options = new Set(terms.filter(t => t.group === term.group).map(t => t.combo))
    assert(options.size >= 3, term.id + ' needs quiz options')
  }
  if (term.formulas) {
    assert.equal(new Set(term.formulas).size, 2)
    assert.equal(term.results.length, 2)
  }
}

for (const term of editions.get(second)) {
  if (term.cases) {
    assert.equal(term.cases.length, 2)
    assert.notDeepEqual(term.cases[0].output, term.cases[1].output, term.id)
  }
  if (term.lab) {
    assert.equal(term.lab.examples.length, 2)
    assert.notDeepEqual(term.lab.results[0], term.lab.results[1], term.id)
  }
  if (term.phrase) assert.equal(term.phrase.replace('~', term.en), term.sentence)
  if (term.sound) {
    assert(term.steps.length > 0 && term.steps.every(note => Number.isFinite(note) && note >= 0))
  }
}
assert.equal(editions.get(second).filter(t => t.scene === 'metric').length, 30)
assert.equal(new Set(latestTerms.map(t => t.description)).size, latestTerms.length)

for (const [topic, groups] of slideTopics) {
  const selected = terms.filter(t => matchesFilter(t, 'PPT 디자인', topic))
  assert(selected.length > 0 && selected.every(t => groups.includes(t.group)), topic)
}

const totals = field => Object.fromEntries(fieldGroups.get(field).map(group =>
  [group, terms.filter(t => matchesFilter(t, field, group)).length]))
const counts = totals(latest)
assert.deepEqual(counts, {'웹 효과':120,'그라디언트':376,'SVG 아이콘':4865,'디자인 색상':4947,'이모지 확장':1459})
assert.deepEqual(totals(third), {
  '웹 색상':139, HTML:100, '단위 변환':100, '파일 형식':121, 'HTTP 상태':60, '정규식':60,
  '마크다운':40, '수학 기호':80, '편집 기호':60, '이모지':120, '현지화':120,
})
for (const t of editions.get(third)) {
  const d=t.atlas
  if (d.pattern) assert(new RegExp(d.pattern, 'gu').test(d.sample),t.id)
  if (d.factor) assert(Number.isFinite(d.factor) && d.factor>0 && Number.isFinite(d.offset))
  if (d.mime) assert(d.mime.includes('/'))
  if (d.language) assert(Intl.getCanonicalLocales(d.tag).length)
}
assert.deepEqual(totals(second), {
  'AI·머신러닝':80, '아이콘 디자인':100, 'JavaScript':125, 'Python':125, 'SQL':100,
  '데이터 분석':100, '디지털 마케팅':100, '이커머스':100, '업무 영어':70, '음악 이론':100
})

const custom = [...fieldGroups].filter(([f]) => !editions.has(f)).map(([category, groups], i) => ({
  id:'user-' + i, kind:'note', group:groups[0], category, name:'메모', en:'', description:'예시', usage:'', prompt:''
}))
const saved = [...recent]
const restored = parseLibrary(JSON.stringify({version:1, custom, saved}))
assert.deepEqual(restored.saved, saved)
assert.deepEqual(restored.custom.map(t => t.group), custom.map(t => t.group))
console.log(terms.length + ' terms in ' + fields.length + ' fields. Additions:', counts)

const {effects,rank,sites,moods,goals,cssFor,effectId} = await import('../src/domains/effects.js')
for (const t of terms) assert(t.keywords.every(k=>typeof k==='string'),t.id)
const icons=new Map()
const values=new Set()
for(const t of latestTerms){
  const {slug,chunk,hex,stops,sign,f}=t.world
  let value
  if(slug){
    if(!icons.has(chunk)){
      const path=new URL('../src/domains/world/icons/'+chunk+'.json',import.meta.url)
      icons.set(chunk,new Map(JSON.parse(readFileSync(path,'utf8'))))
    }
    const paths=icons.get(chunk).get(slug)
    assert(paths.length&&paths.every(p=>p.d),t.id)
    value=JSON.stringify(paths)
  }else if(hex){
    assert.match(hex,/^#[a-f0-9]{6}$/)
    value=hex
  }else if(stops){
    assert(stops.length>=2&&stops.every(c=>/^#[a-f0-9]{6}$/.test(c)))
    value=stops.join(',')
  }else if(sign)value=sign
  else value=f.css?f.extra+f.css.replace(/@keyframes \w+/,''):f.active
  assert(value&&!values.has(value),t.id)
  values.add(value)
}
for(const f of effects){
  assert.equal(byId.get(effectId(f)).world.f,f)
  assert(cssFor(f,'#112233',300).includes('prefers-reduced-motion'))
}
let checks=0
for(const site of sites.keys())for(const mood of moods.keys())for(const goal of goals.keys())
for(const touch of [true,false])for(const reduce of [true,false])for(const target of ['자동','카드','버튼','제목']){
  const result=rank({site,mood,goal,touch,reduce,target})
  assert(result.length&&result.every(f=>(!touch||f.mode!=='pointer')&&(!reduce||f.mode==='still')&&(target==='자동'||f.target===target)))
  checks++
}
console.log('Recommendation profiles checked:',checks)
