import { useState } from 'react'
import { Coins, Gift, History, Wallet } from 'lucide-react'
import heroGifts from '../assets/gifts.webp'
import coffee from '../assets/coffee.webp'
import voucher from '../assets/voucher.webp'
import books from '../assets/books.webp'
import course from '../assets/course.webp'
import conference from '../assets/conference.webp'
import laboratory from '../assets/laboratory.webp'
import holiday from '../assets/holiday.webp'
import gift from '../assets/art/gift.png'
import coin from '../assets/art/coin.png'
import giftAnimation from '../assets/art/gift.json?url'
import AnimatedCounter from '../components/AnimatedCounter.jsx'
import { CelebrationModal } from '../components/Celebrations.jsx'
import { FloatingArt, HeroBanner } from '../components/Experience.jsx'
import { EmptyState, IconTile, Modal, SectionHeading } from '../components/ui.jsx'
import { useKudos } from '../context/KudosContext.jsx'
import { rewards } from '../data/catalog.js'
import { formatPoints, fullDate } from '../utils/metrics.js'

const rewardImages = { cafeteria: coffee, gift: voucher, book: books, course, conference, grant: laboratory, leave: holiday }

function RewardCard({ reward, balance, onRedeem }) {
  const available = balance >= reward.cost
  return <article className="card catalog-card reward-card">
    <div className="reward-art">
      <img src={rewardImages[reward.id]} alt="" loading="lazy" decoding="async" />
      <IconTile icon={reward.icon} tone={reward.tone} size={21} />
    </div>
    <h2>{reward.name}</h2><p>{reward.description}</p>
    <div className="reward-availability">
      <span className={`status-pill ${available ? 'status-approved' : 'status-locked'}`}>
        {available ? 'Available' : `${formatPoints(reward.cost - balance)} points to go`}
      </span>
    </div>
    <div className="reward-bottom">
      <span><Coins size={17} /> {formatPoints(reward.cost)} pts</span>
      <button className="button button-secondary" disabled={!available} onClick={() => onRedeem(reward)}>{available ? 'Redeem' : 'Insufficient points'}</button>
    </div>
  </article>
}

export default function Rewards() {
  const { data, employee, run } = useKudos()
  const [view, setView] = useState('catalogue')
  const [selected, setSelected] = useState(null)
  const [redeemed, setRedeemed] = useState(null)
  const [saving, setSaving] = useState(false)
  const history = data.redemptions.filter((item) => item.employeeId === employee.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt))

  async function confirm() {
    setSaving(true)
    if (await run({ type: 'redeem', rewardId: selected.id })) {
      setRedeemed(selected)
      setSelected(null)
    }
    setSaving(false)
  }

  return (
    <div className="page-flow">
      <HeroBanner title="Your achievements. Your rewards." image={heroGifts} variant="market"
        label="Rewards store" icon={Gift} description="Trade your points for simulated campus benefits, professional learning and more."
        art={<div className="market-stage" aria-hidden="true"><FloatingArt image={gift} />
          <img className="hero-coin coin-one" src={coin} alt="" /><img className="hero-coin coin-two" src={coin} alt="" /></div>} />
      <section className="balance-banner market-wallet">
        <IconTile icon={Wallet} tone="amber" size={27} />
        <div><span>Available balance</span><h2><AnimatedCounter value={employee.points} /> <small>points</small></h2></div>
        <span className="balance-aside">Demo wallet</span>
      </section>
      <div className="segmented" aria-label="Rewards views" role="group">
        <button aria-pressed={view === 'catalogue'} onClick={() => setView('catalogue')}><Gift size={17} /> Rewards catalogue</button>
        <button aria-pressed={view === 'history'} onClick={() => setView('history')}><History size={17} /> Redemption history</button>
      </div>
      {view === 'catalogue' ? <div className="catalog-grid">
        {rewards.map((reward) => <RewardCard key={reward.id} reward={reward} balance={employee.points} onRedeem={setSelected} />)}
      </div> : <section className="card panel">
        <SectionHeading title="Your redemptions" description="A record of rewards you’ve redeemed with your points." />
        {history.length ? <ul className="activity-list">{history.map((item) => {
          const reward = rewards.find((entry) => entry.id === item.rewardId)
          return <li key={item.id}><IconTile icon={reward.icon} tone={reward.tone} /><div><strong>{reward.name}</strong><small>{fullDate(item.createdAt)}</small></div><span className="points-pill">−{formatPoints(item.points)} pts</span></li>
        })}</ul> : <EmptyState title="No redemptions yet" detail="Redeemed rewards will appear here." icon={Gift} />}
      </section>}
      {selected && <Modal title="Confirm redemption" canClose={!saving} onClose={() => setSelected(null)}>
        <p>Redeem <strong>{selected.name}</strong> for <strong>{formatPoints(selected.cost)} points</strong>?</p>
        <dl className="reference-list modal-breakdown">
          <div><dt>Current balance</dt><dd>{formatPoints(employee.points)} pts</dd></div>
          <div><dt>Balance after redemption</dt><dd>{formatPoints(Math.max(0, employee.points - selected.cost))} pts</dd></div>
        </dl>
        <div className="modal-actions"><button className="button button-secondary" disabled={saving} onClick={() => setSelected(null)}>Cancel</button><button className="button button-primary" disabled={saving || employee.points < selected.cost} onClick={confirm}>Confirm redemption</button></div>
      </Modal>}
      {redeemed && <CelebrationModal title="Reward redeemed!" description={`${redeemed.name} is now in your redemption history.`}
        onClose={() => setRedeemed(null)} art={<FloatingArt image={gift} animation={giftAnimation} className="celebration-gift" loop={false} />}>
        <strong><AnimatedCounter value={employee.points} /> points remaining</strong>
      </CelebrationModal>}
    </div>
  )
}
