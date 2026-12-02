import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  Check, ClipboardCheck, Coins, RotateCcw, Search, UserRoundPlus, Users, X,
} from 'lucide-react'
import { Avatar, EmptyState, IconTile, Modal, PageHeading, SectionHeading, Select } from '../components/ui.jsx'
import { useKudos } from '../context/KudosContext.jsx'
import { badges, categoryById } from '../data/catalog.js'
import { formatPoints, fullDate } from '../utils/metrics.js'

export function HrNominations() {
  const { data, pending, employees, run } = useKudos()
  const [reviewing, setReviewing] = useState('')
  const reduced = useReducedMotion()
  const past = data.nominations.filter((item) => item.status !== 'pending').sort((a, b) => b.reviewedAt.localeCompare(a.reviewedAt)).slice(0, 6)

  async function review(nominationId, approve) {
    setReviewing(nominationId)
    await run({ type: 'review', nominationId, approve })
    setReviewing('')
  }

  return (
    <div className="page-flow hr-page">
      <PageHeading title="Nominations" description="Review faculty contributions submitted by colleagues." />
      <section className="card panel hr-panel">
        <SectionHeading title="Pending nominations" description="Approval credits the recipient and publishes the recognition.">
          <span className="hr-count">{pending.length} pending</span>
        </SectionHeading>
        {pending.length ? <div className="nomination-list"><AnimatePresence initial={false}>{pending.toSorted((a, b) => b.createdAt.localeCompare(a.createdAt)).map((item) => {
          const category = categoryById[item.categoryId]
          const recipient = employees[item.recipientId]
          return (
            <motion.article className="nomination" key={item.id} layout={!reduced}
              exit={reduced ? undefined : { opacity: 0, x: -5 }} transition={{ duration: .17 }}>
              <div className="post-byline"><Avatar person={recipient} /><div><h3>{recipient.name}</h3><p className="muted">Nominated by {employees[item.senderId].name} · {fullDate(item.createdAt)}</p></div></div>
              <div className="nomination-context"><span className={`category-chip tone-${category.tone}`}>{category.name}</span><span className="points-pill">+{formatPoints(item.points)} pts</span></div>
              <p className="post-message">{item.message}</p>
              <div className="nomination-actions" role="group" aria-label={`Review ${recipient.name} nomination`}>
                <button className="button button-secondary" disabled={Boolean(reviewing)} onClick={() => review(item.id, false)}><X size={16} /> Reject</button>
                <button className="button button-primary" disabled={Boolean(reviewing)} onClick={() => review(item.id, true)}><Check size={16} /> Approve</button>
              </div>
            </motion.article>
          )
        })}</AnimatePresence></div> : <EmptyState title="No pending nominations" detail="New peer nominations will appear here for review." icon={ClipboardCheck} />}
      </section>
      <section className="card panel hr-panel">
        <SectionHeading title="Recent decisions" description="The six most recent approvals and rejections." />
        {past.length ? <div className="table-scroll"><table>
          <thead><tr><th>Recipient</th><th>Category</th><th>Reviewed</th><th>Status</th></tr></thead>
          <tbody>{past.map((item) => <tr key={item.id}>
            <th scope="row">{employees[item.recipientId].name}</th><td>{categoryById[item.categoryId].name}</td><td>{fullDate(item.reviewedAt)}</td>
            <td><span className={`status-pill status-${item.status}`}>{item.status}</span></td>
          </tr>)}</tbody>
        </table></div> : <EmptyState title="No decisions yet" detail="Reviewed nominations will appear here." />}
      </section>
    </div>
  )
}

export function HrEmployees() {
  const { data, employees, run } = useKudos()
  const [query, setQuery] = useState('')
  const [department, setDepartment] = useState('')
  const [selected, setSelected] = useState(null)
  const [points, setPoints] = useState('')
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const search = query.trim().toLowerCase()
  const departments = [...new Set(data.employees.map((person) => person.department))].sort()
  const filtered = data.employees.filter((person) => (!department || person.department === department) &&
    [person.name, person.department].some((value) => value.toLowerCase().includes(search)))
  const recentAwards = data.transactions.filter((item) => item.type === 'manual').sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5)

  function openAward(person) {
    setSelected(person)
    setPoints('')
    setMessage('')
  }

  async function submitAward(event) {
    event.preventDefault()
    setSaving(true)
    if (await run({ type: 'award', employeeId: selected.id, points: Number(points), message })) setSelected(null)
    setSaving(false)
  }

  return (
    <div className="page-flow hr-page">
      <PageHeading title="Faculty directory" description="Look up faculty balances, see achievements, and award performance points." />
      <section className="card panel hr-panel">
        <div className="directory-filters">
          <label className="search-field employee-search"><Search size={18} /><input aria-label="Search employees by name or department" type="search" value={query} placeholder="Search name or department…" onChange={(event) => setQuery(event.target.value)} /></label>
          <div className="directory-filter-tools">
            <Select aria-label="Filter by department" value={department} onChange={(event) => setDepartment(event.target.value)}>
              <option value="">All departments</option>{departments.map((name) => <option key={name}>{name}</option>)}
            </Select>
            <span className="hr-count" role="status">{filtered.length} of {data.employees.length} faculty</span>
          </div>
        </div>
        {filtered.length ? <div className="table-scroll"><table>
          <thead><tr><th>Faculty member</th><th>Department</th><th>Points</th><th>Achievements</th><th><span className="sr-only">Action</span></th></tr></thead>
          <tbody>{filtered.map((person) => <tr key={person.id}>
            <th scope="row"><div className="employee-cell"><Avatar person={person} /><span>{person.name}<small>{person.designation} · {person.id}</small></span></div></th>
            <td>{person.department}</td><td><strong>{formatPoints(person.points)}</strong></td>
            <td>{person.earnedBadges.length ? <div className="directory-badges">
              {badges.filter((badge) => person.earnedBadges.some(({ id }) => id === badge.id)).map((badge) =>
                <span className={`category-chip tone-${badge.tone}`} key={badge.id}>{badge.name}</span>
              )}
            </div> : <span className="muted">None yet</span>}</td>
            <td><button className="button button-secondary button-small" aria-label={`Award points to ${person.name}`} onClick={() => openAward(person)}><UserRoundPlus size={16} /> Award points</button></td>
          </tr>)}</tbody>
        </table></div> : <EmptyState title="No matching faculty" detail="Try another name or department." icon={Users} />}
      </section>
      <section className="card panel hr-panel">
        <SectionHeading title="Recent manual awards" description="Performance points and the reasons recorded by HR." />
        {recentAwards.length ? <ul className="activity-list">{recentAwards.map((item) => (
          <li key={item.id}><IconTile icon={Coins} /><div><strong>{employees[item.employeeId].name}</strong><small>{item.reason} · {fullDate(item.createdAt)}</small></div><span className="points-pill">+{formatPoints(item.points)} pts</span></li>
        ))}</ul> : <EmptyState title="No manual awards" detail="Performance points will appear here." icon={Coins} />}
      </section>
      {selected && <Modal title="Award performance points" canClose={!saving} onClose={() => setSelected(null)}>
        <p>Award points to <strong>{selected.name}</strong>.</p>
        <form className="form-stack modal-form" onSubmit={submitAward}>
          <label className="field"><span>Points (1–10,000)</span><input type="number" required min={1} max={10000} step={1} value={points} onChange={(event) => setPoints(event.target.value)} /></label>
          <label className="field"><span>Reason</span><textarea required maxLength={300} rows={3} value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Describe the contribution being recognized…" /></label>
          <div className="modal-actions"><button type="button" className="button button-secondary" disabled={saving} onClick={() => setSelected(null)}>Cancel</button><button type="submit" className="button button-primary" disabled={saving}><Coins size={17} /> Award points</button></div>
        </form>
      </Modal>}
    </div>
  )
}

export function HrSettings() {
  const { run } = useKudos()
  const [resetOpen, setResetOpen] = useState(false)
  const [saving, setSaving] = useState(false)

  async function reset() {
    setSaving(true)
    if (await run({ type: 'reset' })) setResetOpen(false)
    setSaving(false)
  }

  return (
    <div className="page-flow hr-page">
      <PageHeading title="Demo settings" description="Manage the fictional records saved in this browser." />
      <section className="card panel hr-settings-card">
        <div className="hr-settings-copy">
          <IconTile icon={RotateCcw} tone="pink" />
          <SectionHeading title="Restore sample records" description="Reset the faculty directory, recognition history, and reward balances to their starting values." />
        </div>
        <button className="button button-danger-outline" onClick={() => setResetOpen(true)}><RotateCcw size={16} /> Reset demo data</button>
      </section>
      {resetOpen && <Modal title="Reset demo data?" canClose={!saving} onClose={() => setResetOpen(false)}>
        <p>This replaces saved nominations, point awards, likes, comments, and redemptions with the original fictional records.</p>
        <div className="modal-actions"><button className="button button-secondary" disabled={saving} onClick={() => setResetOpen(false)}>Cancel</button><button className="button button-danger" disabled={saving} onClick={reset}>Reset demo data</button></div>
      </Modal>}
    </div>
  )
}
