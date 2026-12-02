import { useState } from 'react'
import { Coins, Gift, History } from 'lucide-react'
import { EmptyState, IconTile, Modal, PageHeading, SectionHeading } from '../components/ui.jsx'
import { useKudos } from '../context/KudosContext.jsx'
import { rewards } from '../data/catalog.js'
import { formatPoints, fullDate } from '../utils/metrics.js'

export default function Rewards() {
  const { data, employee, run } = useKudos()
  const [view, setView] = useState('catalogue')
  const [selected, setSelected] = useState(null)
  const [saving, setSaving] = useState(false)
  const history = data.redemptions.filter((item) => item.employeeId === employee.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt))

  async function confirm() {
    setSaving(true)
    if (await run({ type: 'redeem', rewardId: selected.id })) setSelected(null)
    setSaving(false)
  }

  return (
    <div className="page-flow">
      <PageHeading title="Rewards store" description="Use your points for simulated campus benefits and professional development." />
      <section className="balance-banner">
        <IconTile icon={Coins} tone="amber" size={27} />
        <div><span>Available balance</span><h2>{formatPoints(employee.points)} <small>points</small></h2></div>
        <span className="balance-aside">Demo rewards</span>
      </section>
      <div className="segmented" aria-label="Rewards views" role="group">
        <button aria-pressed={view === 'catalogue'} onClick={() => setView('catalogue')}><Gift size={17} /> Rewards catalogue</button>
        <button aria-pressed={view === 'history'} onClick={() => setView('history')}><History size={17} /> Redemption history</button>
      </div>
      {view === 'catalogue' ? <div className="catalog-grid">
        {rewards.map((reward) => {
          const affordable = employee.points >= reward.cost
          return <article className="card catalog-card reward-card" key={reward.id}>
            <div className={`reward-art tone-${reward.tone}`}><IconTile icon={reward.icon} tone={reward.tone} size={33} /></div>
            <h2>{reward.name}</h2><p>{reward.description}</p>
            <div className="reward-bottom">
              <span><Coins size={17} /> {formatPoints(reward.cost)} pts</span>
              <button className="button button-secondary" disabled={!affordable} onClick={() => setSelected(reward)}>{affordable ? 'Redeem' : 'Insufficient points'}</button>
            </div>
          </article>
        })}
      </div> : <section className="card panel">
        <SectionHeading title="Your redemptions" description="A record of rewards you’ve redeemed with your points." />
        {history.length ? <ul className="activity-list">{history.map((item) => {
          const reward = rewards.find((entry) => entry.id === item.rewardId)
          return <li key={item.id}><IconTile icon={reward.icon} tone={reward.tone} /><div><strong>{reward.name}</strong><small>{fullDate(item.createdAt)}</small></div><span className="points-pill">−{formatPoints(item.points)} pts</span></li>
        })}</ul> : <EmptyState title="No redemptions yet" detail="Redeemed rewards will appear here." icon={Gift} />}
      </section>}
      {selected && <Modal title="Confirm redemption" onClose={() => { if (!saving) setSelected(null) }}>
        <p>Redeem <strong>{selected.name}</strong> for <strong>{formatPoints(selected.cost)} points</strong>?</p>
        <dl className="reference-list modal-breakdown">
          <div><dt>Current balance</dt><dd>{formatPoints(employee.points)} pts</dd></div>
          <div><dt>Balance after redemption</dt><dd>{formatPoints(Math.max(0, employee.points - selected.cost))} pts</dd></div>
        </dl>
        <div className="modal-actions"><button className="button button-secondary" disabled={saving} onClick={() => setSelected(null)}>Cancel</button><button className="button button-primary" disabled={saving || employee.points < selected.cost} onClick={confirm}>Confirm redemption</button></div>
      </Modal>}
    </div>
  )
}
