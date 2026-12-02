import React from 'react'
import { slideTopics } from './terms.js'

export default function SlideGroupOptions({counts}) {
  return slideTopics.map(([topic, groups]) => <optgroup key={topic} label={topic}>
    {groups.map(group => <option key={group} value={group}>
      {group}{counts && ' · ' + (counts.get(group) || 0) + '개'}
    </option>)}
  </optgroup>)
}
