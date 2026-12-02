import { Check, Lock, Sparkles } from 'lucide-react'
import medal from '../assets/art/medal.png'
import { categoryById } from '../data/catalog.js'
import { shortDate } from '../utils/metrics.js'
import { ProgressRing } from './Experience.jsx'
import { IconTile } from './ui.jsx'

const tiers = {
  teamwork: ['bronze', 'Common'],
  mentoring: ['silver', 'Uncommon'],
  development: ['silver', 'Uncommon'],
  community: ['silver', 'Uncommon'],
}

export default function AchievementBadge({ badge }) {
  const [metal, rarity] = tiers[badge.id] ?? ['gold', 'Rare']
  const earned = Boolean(badge.unlockedAt)
  return (
    <article className={`card catalog-card badge-card badge-${metal} ${earned ? 'badge-earned' : 'badge-locked'}`}>
      <div className="badge-showcase">
        <span className="medal-tier">{metal} · {rarity}</span>
        <span className={`status-pill ${earned ? 'status-approved' : 'status-locked'}`}>
          {earned ? <Check size={14} /> : <Lock size={13} />} {earned ? 'Unlocked' : 'Locked'}
        </span>
        <img className="badge-medal-image" src={medal} alt="" loading="lazy" decoding="async" />
        <IconTile className="badge-symbol" icon={badge.icon} tone={earned ? badge.tone : 'gray'} size={30} />
        {earned && <Sparkles className="badge-sparkle" size={17} aria-hidden="true" />}
      </div>
      <h2>{badge.name}</h2>
      <p>{badge.description}</p>
      <p className="badge-criteria">Receive {badge.target} approved recognitions {badge.id === 'excellence' ? 'across any category' : `in ${categoryById[badge.id].name}`}.</p>
      <div className="badge-progress badge-ring-row">
        <div><span>{earned ? `Unlocked ${shortDate(badge.unlockedAt)}` : 'Progress'}</span>
          <strong>{Math.min(badge.progress, badge.target)} of {badge.target} recognitions</strong></div>
        <ProgressRing value={badge.percent} label={`${badge.name} progress`} />
      </div>
    </article>
  )
}
