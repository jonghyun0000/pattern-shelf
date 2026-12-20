import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  terms, fields, fieldOf, fieldGroups, latestTerms, latest, matchesFilter, slideTopics
} from '../src/terms.js'
import {parseLibrary} from '../src/library.js'

const byId = new Map(terms.map(t => [t.id, t]))
const recent = new Set(latestTerms.map(t => t.id))
assert.equal(byId.size, terms.length, 'Duplicate term ID')
assert.equal(recent.size, latestTerms.length, 'Duplicate addition')
assert.equal(recent.size, 1000)
assert.equal(terms.length, 2177)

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

for (const term of latestTerms) {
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
    const options = new Set(latestTerms.filter(t => t.group === term.group).map(t => t.combo))
    assert(options.size >= 3, term.id + ' needs quiz options')
  }
  if (term.formulas) {
    assert.equal(new Set(term.formulas).size, 2)
    assert.equal(term.results.length, 2)
  }
}

for (const [topic, groups] of slideTopics) {
  const selected = terms.filter(t => matchesFilter(t, 'PPT 디자인', topic))
  assert(selected.length > 0 && selected.every(t => groups.includes(t.group)), topic)
}

const counts = Object.fromEntries(fieldGroups.get(latest).map(group =>
  [group, terms.filter(t => matchesFilter(t, latest, group)).length]))
assert.deepEqual(counts, {
  '서체 견본':120, '색상 팔레트':110, 'PPT 단축키':120,
  '엑셀·시트':250, '디자인 기법':200, '영상·음향 효과':200
})

const custom = [...fieldGroups].filter(([f]) => f !== latest).map(([category, groups], i) => ({
  id:'user-' + i, kind:'note', group:groups[0], category, name:'메모', en:'', description:'예시', usage:'', prompt:''
}))
const saved = [...recent]
const restored = parseLibrary(JSON.stringify({version:1, custom, saved}))
assert.deepEqual(restored.saved, saved)
assert.deepEqual(restored.custom.map(t => t.group), custom.map(t => t.group))
console.log(terms.length + ' terms in ' + fields.length + ' fields. Additions:', counts)
