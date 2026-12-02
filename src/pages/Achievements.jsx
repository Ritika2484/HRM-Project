import { Award, Check, Lock } from 'lucide-react'
import { IconTile, PageHeading, Progress } from '../components/ui.jsx'
import { useKudos } from '../context/KudosContext.jsx'
import { categoryById } from '../data/catalog.js'
import { getBadges, shortDate } from '../utils/metrics.js'

export default function Achievements() {
  const { approved, employee } = useKudos()
  const badges = getBadges(approved, employee.id)
  const earned = badges.filter((badge) => badge.unlockedAt).length

  return (
    <div className="page-flow">
      <PageHeading title="Achievements" description="Collect badges for approved recognitions across your faculty work." />
      <section className="card achievement-summary">
        <IconTile icon={Award} tone="amber" />
        <div><h2>{earned} of {badges.length} badges earned</h2><p>Each badge below shows the recognition you need to unlock it.</p></div>
        <Progress value={Math.round(earned / badges.length * 100)} label="Badge collection progress" />
      </section>
      <div className="catalog-grid">
        {badges.map((badge) => (
          <article className={`card catalog-card badge-card ${badge.unlockedAt ? '' : 'badge-locked'}`} key={badge.id}>
            <div className="catalog-top">
              <IconTile icon={badge.icon} tone={badge.unlockedAt ? badge.tone : 'gray'} size={28} />
              <span className={`status-pill ${badge.unlockedAt ? 'status-approved' : 'status-locked'}`}>
                {badge.unlockedAt ? <Check size={14} /> : <Lock size={13} />} {badge.unlockedAt ? 'Unlocked' : 'Locked'}
              </span>
            </div>
            <h2>{badge.name}</h2><p>{badge.description}</p>
            <p className="badge-criteria">Receive {badge.target} approved recognitions {badge.id === 'excellence' ? 'across any category' : `in ${categoryById[badge.id].name}`}.</p>
            <div className="badge-progress"><span>{badge.unlockedAt ? `Unlocked ${shortDate(badge.unlockedAt)}` : 'Progress'}</span><strong>{Math.min(badge.progress, badge.target)}/{badge.target}</strong></div>
            <Progress value={badge.percent} label={badge.name} />
          </article>
        ))}
      </div>
    </div>
  )
}
