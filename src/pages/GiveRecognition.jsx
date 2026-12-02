import { useState } from 'react'
import { Check, Coins, GraduationCap, Heart, HeartHandshake, Microscope, Send } from 'lucide-react'
import teamwork from '../assets/teamwork.webp'
import handshake from '../assets/art/handshake.json?url'
import { CelebrationModal } from '../components/Celebrations.jsx'
import { FloatingArt } from '../components/Experience.jsx'
import { Avatar, IconTile, PageHeading, SectionHeading, Select } from '../components/ui.jsx'
import { useKudos } from '../context/KudosContext.jsx'
import { categories, categoryById } from '../data/catalog.js'
import { formatPoints } from '../utils/metrics.js'

const categoryIcons = { research: Microscope, teaching: GraduationCap, teamwork: HeartHandshake, community: Heart }

export default function GiveRecognition() {
  const { data, employee, employees, run, toast } = useKudos()
  const [recipientId, setRecipientId] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const category = categoryById[categoryId]
  const recipient = employees[recipientId]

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
      setSubmitted(true)
    }
    setSaving(false)
  }

  return (
    <div className="page-flow give-page">
      <PageHeading title="Give recognition" description="Thank a colleague and tell them how their work made a difference." />
      <div className="detail-grid nomination-layout">
        <section className="card panel nomination-form">
          <SectionHeading title="New nomination" />
          <form className="form-stack" onSubmit={submit}>
            <label className="field"><span>Colleague</span>
              <Select value={recipientId} required onChange={(event) => setRecipientId(event.target.value)}>
                <option value="">Select a faculty member</option>
                {data.employees.filter((person) => person.id !== employee.id).map((person) => (
                  <option key={person.id} value={person.id}>{person.name} · {person.department}</option>
                ))}
              </Select>
            </label>
            <fieldset className="category-field">
              <legend>Recognition category</legend>
              <div className="category-options">
                {categories.map((item) => (
                  <label key={item.id} className="category-option">
                    <input className="sr-only" type="radio" name="category" required value={item.id} checked={categoryId === item.id}
                      onChange={(event) => setCategoryId(event.target.value)} />
                    <span className="category-option-body">
                      <IconTile icon={categoryIcons[item.id] ?? item.icon} tone={item.tone} size={18} />
                      <span><strong>{item.name}</strong><small>+{formatPoints(item.points)} pts</small></span>
                      {item.id === categoryId && <Check className="category-tick" size={14} aria-hidden="true" />}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="field"><span>Appreciation message</span>
              <textarea required rows={4} maxLength={600} value={message} placeholder="Describe what your colleague did and who it helped…" onChange={(event) => setMessage(event.target.value)} aria-describedby="message-length" />
              <small className="field-count" id="message-length">{message.length}/600</small>
            </label>
            <div className="form-summary">
              <IconTile icon={Coins} /><div><strong>{category ? `${formatPoints(category.points)} points` : 'Reward points'}</strong><p>{category ? 'Awarded to your colleague after HR approval.' : 'Choose a category to see the points for this nomination.'}</p></div>
            </div>
            <div><button type="submit" className="button button-primary" disabled={saving}><Send size={17} /> {saving ? 'Submitting…' : 'Submit recognition'}</button></div>
          </form>
        </section>
        <div className="page-flow nomination-aside">
          <div className="teamwork-photo" aria-hidden="true">
            <img src={teamwork} alt="" />
            <FloatingArt animation={handshake} className="teamwork-art" fallback={<IconTile icon={HeartHandshake} tone="violet" size={43} />} />
          </div>
          <aside className="card panel nomination-preview">
            <SectionHeading title="Live preview" />
            <div className="post-byline"><Avatar person={recipient ?? employee} />
              <div><strong>{recipient ? `For ${recipient.name}` : 'Choose a colleague'}</strong><small>From {employee.name}</small></div>
            </div>
            {category && <span className={`category-chip tone-${category.tone}`}>{category.name} · +{formatPoints(category.points)} pts</span>}
            <p className="post-message">{message.trim() || 'Your appreciation message will appear here as you write.'}</p>
          </aside>
          <aside className="card panel info-panel">
            <IconTile icon={HeartHandshake} />
            <h2>What happens next?</h2>
            <ul className="checklist">
              <li><Check size={17} /> HR reviews your nomination.</li>
              <li><Check size={17} /> Your colleague receives points upon approval.</li>
              <li><Check size={17} /> The approved post appears on the Recognition Wall.</li>
            </ul>
          </aside>
        </div>
      </div>
      {submitted && <CelebrationModal title="Recognition submitted" description="Your nomination is pending HR approval."
        onClose={() => setSubmitted(false)} />}
    </div>
  )
}
