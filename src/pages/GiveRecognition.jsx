import { useState } from 'react'
import { Check, Coins, HeartHandshake, Send } from 'lucide-react'
import { IconTile, PageHeading, SectionHeading, Select } from '../components/ui.jsx'
import { useKudos } from '../context/KudosContext.jsx'
import { categories, categoryById } from '../data/catalog.js'
import { formatPoints } from '../utils/metrics.js'

export default function GiveRecognition() {
  const { data, employee, run, toast } = useKudos()
  const [recipientId, setRecipientId] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const category = categoryById[categoryId]

  async function submit(event) {
    event.preventDefault()
    if (!message.trim()) {
      toast('Enter an appreciation message.', 'error')
      return
    }
    setSaving(true)
    if (await run({ type: 'nominate', recipientId, categoryId, message })) {
      setRecipientId('')
      setCategoryId('')
      setMessage('')
    }
    setSaving(false)
  }

  return (
    <div className="page-flow">
      <PageHeading title="Give recognition" description="Thank a colleague and tell them how their work made a difference." />
      <div className="detail-grid">
        <section className="card panel">
          <SectionHeading title="New nomination" description="Share a specific example so your colleague knows what you appreciated." />
          <form className="form-stack" onSubmit={submit} onInvalid={() => toast('Complete all required fields before submitting.', 'error')}>
            <label className="field"><span>Colleague</span>
              <Select value={recipientId} required onChange={(event) => setRecipientId(event.target.value)}>
                <option value="">Select a faculty member</option>
                {data.employees.filter((person) => person.id !== employee.id).map((person) => (
                  <option key={person.id} value={person.id}>{person.name} · {person.department}</option>
                ))}
              </Select>
            </label>
            <label className="field"><span>Recognition category</span>
              <Select value={categoryId} required onChange={(event) => setCategoryId(event.target.value)}>
                <option value="">Select a category</option>
                {categories.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}
              </Select>
            </label>
            <label className="field"><span>Appreciation message</span>
              <textarea required rows={6} maxLength={600} value={message} placeholder="Describe what your colleague did and who it helped…" onChange={(event) => setMessage(event.target.value)} aria-describedby="message-length" />
              <small className="field-count" id="message-length">{message.length}/600</small>
            </label>
            <div className="form-summary">
              <IconTile icon={Coins} /><div><strong>{category ? `${formatPoints(category.points)} points` : 'Reward points'}</strong><p>{category ? 'Awarded to your colleague after HR approval.' : 'Choose a category to see the points for this nomination.'}</p></div>
            </div>
            <div><button type="submit" className="button button-primary" disabled={saving}><Send size={17} /> Submit recognition</button></div>
          </form>
        </section>
        <div className="page-flow">
          <aside className="card panel info-panel">
            <IconTile icon={HeartHandshake} />
            <h2>What happens next?</h2>
            <ul className="checklist">
              <li><Check size={17} /> HR reviews your nomination.</li>
              <li><Check size={17} /> Your colleague receives points upon approval.</li>
              <li><Check size={17} /> The approved post appears on the Recognition Wall.</li>
            </ul>
          </aside>
          <aside className="card panel">
            <SectionHeading title="Points by category" />
            <dl className="reference-list">{categories.map((item) => (
              <div key={item.id}><dt>{item.name}</dt><dd>{formatPoints(item.points)} pts</dd></div>
            ))}</dl>
          </aside>
        </div>
      </div>
    </div>
  )
}
