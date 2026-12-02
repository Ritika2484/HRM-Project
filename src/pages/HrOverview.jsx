import { Link } from 'react-router-dom'
import { Award, CalendarDays, ChartNoAxesCombined, ClipboardCheck, Clock3, Coins, Gift, ShieldCheck, Users } from 'lucide-react'
import analyticsPhoto from '../assets/analytics.webp'
import { HeroBanner } from '../components/Experience.jsx'
import { Avatar, EmptyState, IconTile, SectionHeading, StatCard } from '../components/ui.jsx'
import { useKudos } from '../context/KudosContext.jsx'
import { categoryById } from '../data/catalog.js'
import { formatPoints, recognitionByDepartment, shortDate } from '../utils/metrics.js'

export default function HrOverview() {
  const { approved, data, employees, pending } = useKudos()
  const awarded = data.transactions.reduce((total, item) => total + Math.max(item.points, 0), 0)
  const badgesEarned = data.employees.reduce((total, person) => total + person.earnedBadges.length, 0)
  const queue = pending.toSorted((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 3)
  const departments = recognitionByDepartment(data.employees, approved)
  const largestCount = departments[0]?.value || 1
  const recentApprovals = approved.toSorted((a, b) => b.reviewedAt.localeCompare(a.reviewedAt)).slice(0, 5)

  return (
    <div className="page-flow hr-page">
      <HeroBanner title="Recognition overview" label="Human resources" icon={ShieldCheck} image={analyticsPhoto}
        variant="admin" description="Review faculty nominations and see how recognition and rewards are shared across departments.">
        <div className="hero-actions">
          <Link className="button button-light" to="/hr/nominations"><ClipboardCheck size={18} /> Review nominations</Link>
          <Link className="button button-hero-secondary" to="/hr/analytics"><ChartNoAxesCombined size={17} /> View analytics</Link>
        </div>
      </HeroBanner>

      <section className="hr-metrics" aria-labelledby="hr-metrics-heading">
        <div className="snapshot-heading">
          <h2 id="hr-metrics-heading">Faculty at a glance</h2>
          <span><CalendarDays size={15} /> {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
        </div>
        <div className="stat-grid hr-stats">
          <StatCard label="Pending nominations" value={pending.length} icon={Clock3} tone="amber" />
          <StatCard label="Approved recognitions" value={approved.length} icon={ClipboardCheck} tone="teal" />
          <StatCard label="Points awarded" value={awarded} icon={Coins} />
          <StatCard label="Faculty members" value={data.employees.length} icon={Users} tone="blue" />
          <StatCard label="Rewards redeemed" value={data.redemptions.length} icon={Gift} tone="pink" />
          <StatCard label="Badges earned" value={badgesEarned} icon={Award} tone="amber" />
        </div>
      </section>

      <div className="hr-overview-grid">
        <section className="card panel hr-panel">
          <SectionHeading title="Review queue" description="Latest nominations awaiting a decision.">
            <Link className="text-link" to="/hr/nominations">View queue</Link>
          </SectionHeading>
          {queue.length ? (
            <ul className="hr-queue">
              {queue.map((item) => (
                <li key={item.id}>
                  <Avatar person={employees[item.recipientId]} />
                  <div><strong>{employees[item.recipientId].name}</strong><small>{categoryById[item.categoryId].name} · {shortDate(item.createdAt)}</small></div>
                  <span className="points-pill">+{formatPoints(item.points)} pts</span>
                </li>
              ))}
            </ul>
          ) : <EmptyState title="Queue is clear" detail="New nominations will appear here." icon={ClipboardCheck} />}
        </section>

        <section className="card panel hr-panel">
          <SectionHeading title="Recognition by department" description="All approved recognitions by recipient department." />
          <ul className="department-list">
            {departments.map(({ name, value }) => (
              <li key={name}>
                <div><span>{name}</span><strong>{formatPoints(value)}</strong></div>
                <div className="department-bar" aria-hidden="true"><span style={{ width: `${100 * value / largestCount}%` }} /></div>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <section className="card panel timeline-panel">
        <SectionHeading title="Recent approvals" description="Recognition that has just been credited to the faculty." />
        {recentApprovals.length ? <ul className="activity-list recognition-timeline">
          {recentApprovals.map((item) => {
            const category = categoryById[item.categoryId]
            return <li key={item.id}><IconTile icon={category.icon} tone={category.tone} /><div>
              <strong>{employees[item.recipientId].name}</strong><small>{category.name} · {shortDate(item.reviewedAt)}</small>
            </div><span className="points-pill">+{formatPoints(item.points)} pts</span></li>
          })}
        </ul> : <EmptyState title="No approvals yet" detail="Approved nominations will appear here." icon={ClipboardCheck} />}
      </section>
    </div>
  )
}
