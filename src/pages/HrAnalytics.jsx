import { Scale } from 'lucide-react'
import { BarSummary, ChartLegend, TrendChart } from '../components/Charts.jsx'
import { IconTile, PageHeading, SectionHeading } from '../components/ui.jsx'
import { useKudos } from '../context/KudosContext.jsx'
import { categories, rewards } from '../data/catalog.js'
import { formatPoints, monthlySeries, recognitionByDepartment } from '../utils/metrics.js'

const rewardSeries = [{ key: 'awarded', name: 'Points awarded' }, { key: 'spent', name: 'Points redeemed' }]

export default function HrAnalytics() {
  const { approved, data } = useKudos()
  const departments = recognitionByDepartment(data.employees, approved)
  const categoryData = categories.map(({ id, name }) => ({
    name,
    value: approved.filter((item) => item.categoryId === id).length,
  })).sort((a, b) => b.value - a.value)
  const rewardData = rewards.map(({ id, name }) => ({
    name,
    value: data.redemptions.filter((item) => item.rewardId === id).length,
  })).filter((item) => item.value > 0).sort((a, b) => b.value - a.value)
  const pointRanges = [
    { name: '0–499', min: 0, max: 499 },
    { name: '500–999', min: 500, max: 999 },
    { name: '1,000–1,999', min: 1000, max: 1999 },
    { name: '2,000+', min: 2000, max: Infinity },
  ].map(({ name, min, max }) => ({
    name, value: data.employees.filter(({ points }) => points >= min && points <= max).length,
  }))
  const monthly = monthlySeries(6, {
    awarded: { entries: data.transactions.filter((entry) => entry.points > 0), dateField: 'createdAt', amount: (entry) => entry.points },
    spent: { entries: data.redemptions, dateField: 'createdAt', amount: (entry) => entry.points },
  })

  return (
    <div className="page-flow hr-page">
      <PageHeading title="Recognition analytics" description="Explore how recognition and rewards are distributed across the faculty." />
      <section className="card panel">
        <SectionHeading title="Monthly reward activity" description="Points awarded and redeemed over the last six months." />
        <TrendChart data={monthly} series={rewardSeries} label="Monthly points awarded and redeemed" />
        <ChartLegend series={rewardSeries} />
      </section>
      <div className="two-column">
        <section className="card panel"><SectionHeading title="Recognition by department" /><BarSummary data={departments} label="Approved recognitions by recipient department" unit="Recognitions" /></section>
        <section className="card panel"><SectionHeading title="Recognition by category" /><BarSummary data={categoryData} label="Approved recognitions by category" unit="Recognitions" /></section>
        <section className="card panel"><SectionHeading title="Most redeemed rewards" /><BarSummary data={rewardData} label="Rewards by number of redemptions" unit="Redemptions" /></section>
        <section className="card panel"><SectionHeading title="Employee point distribution" description="Number of employees in each available balance range." /><BarSummary data={pointRanges} label="Employee counts by reward point balance" unit="Employees" /></section>
      </div>
      <section className="card panel">
        <SectionHeading title="Recognition fairness" description="Compare the volume of approved recognitions received across departments. Counts alone can’t measure employee performance."><IconTile icon={Scale} /></SectionHeading>
        <div className="table-scroll">
          <table>
            <thead><tr><th>Department</th><th>Faculty</th><th>Recognitions received</th><th>Recognitions per faculty member</th></tr></thead>
            <tbody>{departments.map(({ name, headcount, value }) => <tr key={name}><th scope="row">{name}</th><td>{headcount}</td><td>{formatPoints(value)}</td><td>{(value / headcount).toFixed(1)}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
