import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  terms, fields, fieldOf, fieldGroups, latestTerms, latest, editions, previous, matchesFilter, slideTopics
} from '../src/terms.js'
import {parseLibrary} from '../src/library.js'

const byId = new Map(terms.map(t => [t.id, t]))
const recent = new Set(latestTerms.map(t => t.id))
assert.equal(byId.size, terms.length, 'Duplicate term ID')
assert.equal(recent.size, latestTerms.length, 'Duplicate addition')
assert.equal(recent.size, 1000)
assert.equal(terms.length, 3177)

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

assert.equal(fields.length, 33)
assert.equal(editions.get(previous).length, 1000)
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

for (const term of latestTerms) {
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
assert.equal(latestTerms.filter(t => t.scene === 'metric').length, 30)
assert.equal(new Set(latestTerms.map(t => t.description)).size, latestTerms.length)

for (const [topic, groups] of slideTopics) {
  const selected = terms.filter(t => matchesFilter(t, 'PPT 디자인', topic))
  assert(selected.length > 0 && selected.every(t => groups.includes(t.group)), topic)
}

const counts = Object.fromEntries(fieldGroups.get(latest).map(group =>
  [group, terms.filter(t => matchesFilter(t, latest, group)).length]))
assert.deepEqual(counts, {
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
