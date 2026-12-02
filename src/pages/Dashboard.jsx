import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Award, CalendarDays, Coins, Gift, HeartHandshake, Quote, Sparkles } from 'lucide-react'
import celebrationPhoto from '../assets/celebration.webp'
import trophy from '../assets/art/trophy.png'
import coin from '../assets/art/coin.png'
import popper from '../assets/art/party-popper.json?url'
import { ChartLegend, TrendChart } from '../components/Charts.jsx'
import { FloatingArt, HeroBanner, ProgressRing } from '../components/Experience.jsx'
import { Avatar, EmptyState, IconTile, SectionHeading, Select, StatCard } from '../components/ui.jsx'
import { useKudos } from '../context/KudosContext.jsx'
import { categoryById } from '../data/catalog.js'
import { featuredRecognition, formatPoints, getBadges, monthlySeries, shortDate } from '../utils/metrics.js'

const series = [{ key: 'received', name: 'Received' }, { key: 'given', name: 'Given' }]

export default function Dashboard() {
  const { data, approved, employee, employees } = useKudos()
  const [months, setMonths] = useState(6)
  const received = approved.filter((item) => item.recipientId === employee.id)
  const given = approved.filter((item) => item.senderId === employee.id)
  const redeemed = data.redemptions.filter((item) => item.employeeId === employee.id)
  const badges = getBadges(approved, employee.id)
  const earned = badges.filter((badge) => badge.unlockedAt).sort((a, b) => b.unlockedAt.localeCompare(a.unlockedAt))
  const next = badges.filter((badge) => !badge.unlockedAt).sort((a, b) => b.percent - a.percent)[0]
  const activity = received.toSorted((a, b) => b.reviewedAt.localeCompare(a.reviewedAt)).slice(0, 4)
  const { post: spotlight } = featuredRecognition(approved)
  const trend = monthlySeries(months, {
    received: { entries: received, dateField: 'reviewedAt' }, given: { entries: given, dateField: 'reviewedAt' },
  })

  return (
    <div className="page-flow dashboard-page">
      <HeroBanner variant="dashboard" image={celebrationPhoto} icon={Sparkles} label={`Welcome back, ${employee.name}`}
        title="Great work deserves great recognition."
        description="Celebrate achievements, appreciate your colleagues and turn your contributions into meaningful rewards."
        art={<div className="hero-trophy-stage" aria-hidden="true">
          <span className="trophy-halo" />
          <FloatingArt animation={popper} className="trophy-sparkle" loop={false} fallback={<Sparkles size={30} />} />
          <FloatingArt image={trophy} className="main-trophy" />
          <img className="hero-coin coin-one" src={coin} alt="" /><img className="hero-coin coin-two" src={coin} alt="" />
        </div>}>
        <div className="hero-actions">
          <Link className="button button-light" to="/give"><HeartHandshake size={18} /> Give Recognition</Link>
          <Link className="button button-hero-secondary" to="/rewards"><Gift size={17} /> Browse Rewards</Link>
        </div>
      </HeroBanner>

      <section aria-labelledby="snapshot-heading" className="snapshot">
        <div className="snapshot-heading"><h2 id="snapshot-heading">Your snapshot</h2><span><CalendarDays size={15} /> {new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</span></div>
        <div className="stat-grid">
          <StatCard icon={Coins} label="Available reward points" value={employee.points} detail="Ready to redeem" />
          <StatCard icon={Award} tone="amber" label="Achievements unlocked" value={earned.length} detail={`of ${badges.length} badges`} />
          <StatCard icon={HeartHandshake} tone="pink" label="Recognitions received" value={received.length} detail="Approved recognitions" />
          <StatCard icon={Gift} tone="teal" label="Rewards redeemed" value={redeemed.length} detail="Successful redemptions" />
        </div>
      </section>

      <div className="dashboard-grid">
        <section className="card panel chart-panel">
          <SectionHeading title="Recognition activity" description="Your monthly recognition trends">
            <Select aria-label="Activity date range" value={months} onChange={(event) => setMonths(Number(event.target.value))}>
              <option value={3}>Last 3 months</option><option value={6}>Last 6 months</option><option value={12}>Last 12 months</option>
            </Select>
          </SectionHeading>
          <TrendChart data={trend} series={series} label="Monthly recognitions received and given" />
          <ChartLegend series={series} />
        </section>

        <section className="card panel badge-panel">
          <SectionHeading title="Achievement progress" description="See how close you are to your next badge." />
          {next ? (
            <div className="next-achievement">
              <ProgressRing value={next.percent} label={`${next.name} progress`} size="ring-large" />
              <div><small>Next achievement</small><strong>{next.name}</strong><span>{Math.min(next.progress, next.target)} of {next.target} recognitions</span></div>
            </div>
          ) : <div className="next-badge"><strong>All badges unlocked</strong></div>}
          {earned.length ? <div className="mini-badges">{earned.slice(0, 3).map((badge) => (
            <div className="mini-badge" key={badge.id}>
              <IconTile icon={badge.icon} tone={badge.tone} /><span>{badge.name}</span>
            </div>
          ))}</div> : <EmptyState title="No badges yet" detail="Approved recognition counts toward your first badge." icon={Award} />}
          <Link className="text-link" to="/achievements">View all achievements</Link>
        </section>
      </div>

      <div className="dashboard-grid">
      <section className="card panel activity timeline-panel">
        <SectionHeading title="Recent recognition" description="The latest appreciation you’ve received">
          <Link to="/wall" className="text-link">View recognition wall</Link>
        </SectionHeading>
        {activity.length ? <ul className="activity-list recognition-timeline">{activity.map((item) => {
          const category = categoryById[item.categoryId]
          return <li key={item.id}>
            <IconTile icon={category.icon} tone={category.tone} />
            <div><strong>{category.name}</strong><small>From {employees[item.senderId].name} · {shortDate(item.reviewedAt)}</small></div>
            <span className="points-pill">+{formatPoints(item.points)} pts</span>
          </li>
        })}</ul> : <EmptyState title="No recognition yet" detail="Approved recognition will appear here." icon={HeartHandshake} />}
      </section>
      {spotlight && <section className="card panel spotlight-panel">
        <SectionHeading title="Faculty spotlight" />
        <Quote size={27} aria-hidden="true" />
        <blockquote>{spotlight.message}</blockquote>
        <div className="spotlight-person"><Avatar person={employees[spotlight.recipientId]} /><div>
          <strong>{employees[spotlight.recipientId].name}</strong><small>{categoryById[spotlight.categoryId].name}</small>
        </div></div>
      </section>}
      </div>
    </div>
  )
}
