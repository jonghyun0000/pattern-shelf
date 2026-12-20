import React from 'react'
import { slideTopics } from './terms.js'

export default function SlideGroupOptions({counts, includeTopics = false}) {
  return slideTopics.map(([topic, groups]) => <optgroup key={topic} label={topic}>
    {includeTopics && <option value={topic}>{topic} 전체{counts && ' · ' + counts.get(topic) + '개'}</option>}
    {groups.map(group => <option key={group} value={group}>
      {group}{counts && ' · ' + (counts.get(group) || 0) + '개'}
    </option>)}
  </optgroup>)
}
