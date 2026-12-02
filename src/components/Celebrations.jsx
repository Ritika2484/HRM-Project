import { useEffect, useRef } from 'react'
import { Award, Check } from 'lucide-react'
import { useKudos } from '../context/KudosContext.jsx'
import { IconTile, Modal } from './ui.jsx'

export function CelebrationModal({ title, description, onClose, children, art }) {
  const canvas = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let stillOpen = true
    let burst
    import('canvas-confetti').then(({ default: confetti }) => {
      if (!stillOpen || !canvas.current) return
      burst = confetti.create(canvas.current, { resize: true, disableForReducedMotion: true })
      burst({ particleCount: 47, spread: 80, startVelocity: 19, ticks: 110, scalar: .65,
        origin: { y: .58 }, colors: ['#7C3AED', '#A78BFA', '#F59E0B', '#10B981'] })
    }).catch(() => {})
    return () => { stillOpen = false; burst?.reset() }
  }, [])

  return (
    <Modal title={title} onClose={onClose}>
      <canvas className="celebration-confetti" ref={canvas} aria-hidden="true" />
      <div className="celebration-body">
        {art ?? <IconTile icon={Check} tone="teal" size={30} className="celebration-medal" />}
        <p>{description}</p>
        {children}
      </div>
      <div className="modal-actions"><button className="button button-primary" onClick={onClose}>Continue</button></div>
    </Modal>
  )
}

function AchievementMoment({ badge, employeeName, onClose }) {
  return <CelebrationModal title="Achievement Unlocked!" onClose={onClose} description={badge.description}
    art={<IconTile icon={badge.icon || Award} tone={badge.tone} className="celebration-medal" size={35} />}>
    <strong>{badge.name}</strong>{employeeName && <small>Earned by {employeeName}</small>}
  </CelebrationModal>
}

export function AchievementCelebrations() {
  const { achievements, dismissAchievement } = useKudos()
  const next = achievements[0]
  return next ? <AchievementMoment key={next.key} badge={next.badge} employeeName={next.employeeName}
    onClose={dismissAchievement} /> : null
}
