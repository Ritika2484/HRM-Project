import { Award } from 'lucide-react'
import awardsPhoto from '../assets/recognition-trophy.jpg'
import trophy from '../assets/art/trophy.png'
import trophyAnimation from '../assets/art/trophy.json?url'
import AchievementBadge from '../components/AchievementBadge.jsx'
import { FloatingArt, HeroBanner, ProgressRing } from '../components/Experience.jsx'
import { IconTile } from '../components/ui.jsx'
import { useKudos } from '../context/KudosContext.jsx'
import { getBadges } from '../utils/metrics.js'

export default function Achievements() {
  const { approved, employee } = useKudos()
  const badges = getBadges(approved, employee.id)
  const earned = badges.filter((badge) => badge.unlockedAt).length

  return (
    <div className="page-flow">
      <HeroBanner title="Achievements" image={awardsPhoto} variant="achievements"
        label="Your badge collection" icon={Award} description="Collect badges for approved recognitions across teaching, research, and campus life."
        art={<FloatingArt image={trophy} animation={trophyAnimation} className="hero-medal-art" loop={false} />} />
      <section className="card achievement-summary">
        <IconTile icon={Award} tone="amber" />
        <div><h2>{earned} of {badges.length} badges earned</h2><p>Each badge below shows the recognition you need to unlock it.</p></div>
        <ProgressRing value={Math.round(earned / badges.length * 100)} label="Badge collection progress" />
      </section>
      <div className="catalog-grid">
        {badges.map((badge) => <AchievementBadge badge={badge} key={badge.id} />)}
      </div>
    </div>
  )
}
