import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Award, CalendarDays, Coins, Gift, HeartHandshake, Sparkles } from 'lucide-react'
import trophy from '../assets/recognition-trophy.jpg'
import { ChartLegend, TrendChart } from '../components/Charts.jsx'
import { EmptyState, IconTile, Progress, SectionHeading, Select, StatCard } from '../components/ui.jsx'
import { useKudos } from '../context/KudosContext.jsx'
import { categoryById } from '../data/catalog.js'
import { formatPoints, getBadges, monthlySeries, shortDate } from '../utils/metrics.js'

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
  const trend = monthlySeries(months, {
    received: { entries: received, dateField: 'reviewedAt' }, given: { entries: given, dateField: 'reviewedAt' },
  })

  return (
    <div className="page-flow dashboard-page">
      <section className="dashboard-hero">
        <div className="hero-orbit" /><div className="hero-orbit orbit-two" />
        <div className="hero-content">
          <span className="hero-label"><Sparkles size={14} /> YOUR RECOGNITION HUB</span>
          <h1>Welcome back,<br />{employee.name}!</h1>
          <p>Celebrate great work, track your progress, and turn your points into rewards.</p>
          <div className="hero-actions">
            <Link className="button button-light" to="/give"><HeartHandshake size={18} /> Give Recognition</Link>
            <Link className="button button-hero-secondary" to="/rewards"><Gift size={17} /> Browse Rewards</Link>
          </div>
        </div>
        <img src={trophy} alt="" className="hero-image" />
      </section>

      <section aria-labelledby="snapshot-heading" className="snapshot">
        <div className="snapshot-heading"><h2 id="snapshot-heading">Your snapshot</h2><span><CalendarDays size={15} /> {new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</span></div>
        <div className="stat-grid">
          <StatCard icon={Coins} label="Available points" value={formatPoints(employee.points)} detail="Ready to redeem" />
          <StatCard icon={Award} tone="amber" label="Achievements earned" value={earned.length} detail={`of ${badges.length} badges unlocked`} />
          <StatCard icon={HeartHandshake} tone="pink" label="Recognition received" value={received.length} detail="Approved recognitions" />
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
          <SectionHeading title="Recent badges" description="Your latest achievements" />
          {earned.length ? <div className="mini-badges">{earned.slice(0, 3).map((badge) => (
            <div className="mini-badge" key={badge.id}>
              <IconTile icon={badge.icon} tone={badge.tone} /><span>{badge.name}</span>
            </div>
          ))}</div> : <EmptyState title="No badges yet" detail="Approved recognition counts toward your first badge." icon={Award} />}
          {next ? (
            <div className="next-badge">
              <span><Sparkles size={15} /> Next achievement</span>
              <div><strong>{next.name}</strong><small>{Math.min(next.progress, next.target)} / {next.target}</small></div>
              <Progress value={next.percent} label={next.name} />
            </div>
          ) : <div className="next-badge"><strong>All badges unlocked</strong></div>}
          <Link className="text-link" to="/achievements">View all achievements</Link>
        </section>
      </div>

      <section className="card panel activity">
        <SectionHeading title="Recent recognition" description="The latest appreciation you’ve received">
          <Link to="/wall" className="text-link">View recognition wall</Link>
        </SectionHeading>
        {activity.length ? <ul className="activity-list">{activity.map((item) => {
          const category = categoryById[item.categoryId]
          return <li key={item.id}>
            <IconTile icon={category.icon} tone={category.tone} />
            <div><strong>{category.name}</strong><small>From {employees[item.senderId].name} · {shortDate(item.reviewedAt)}</small></div>
            <span className="points-pill">+{formatPoints(item.points)} pts</span>
          </li>
        })}</ul> : <EmptyState title="No recognition yet" detail="Approved recognition will appear here." icon={HeartHandshake} />}
      </section>
    </div>
  )
}
