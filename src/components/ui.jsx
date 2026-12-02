import { useEffect, useRef } from 'react'
import {
  Award, BookOpen, CalendarDays, CheckCircle2, ChevronDown, CircleAlert, Coffee, Component, FlaskConical,
  Gift, Globe, GraduationCap, Heart, Lightbulb, Sparkles, Star, Users, X,
} from 'lucide-react'
import { useKudos } from '../context/KudosContext.jsx'

const icons = {
  research: FlaskConical, teaching: Star, mentoring: GraduationCap, teamwork: Users,
  innovation: Lightbulb, development: BookOpen, community: Globe, excellence: Award,
  appreciation: Heart, cafeteria: Coffee, gift: Gift, leave: CalendarDays,
}

export function Avatar({ person, size = 'normal' }) {
  return <span aria-hidden="true" className={`avatar avatar-${size} tone-${person.tone}`}>{person.initials}</span>
}

export function IconTile({ icon, tone = 'violet', className = '', size = 21 }) {
  const Icon = typeof icon === 'string' ? icons[icon] ?? Sparkles : icon
  return <span aria-hidden="true" className={`icon-tile tone-${tone} ${className}`}><Icon size={size} strokeWidth={1.85} /></span>
}

export function PageHeading({ title, description, children }) {
  return (
    <div className="page-heading">
      <div><h1>{title}</h1><p>{description}</p></div>
      {children}
    </div>
  )
}

export function SectionHeading({ title, description, children }) {
  return (
    <div className="section-heading">
      <div><h2>{title}</h2>{description && <p>{description}</p>}</div>
      {children}
    </div>
  )
}

export function StatCard({ label, value, detail, icon, tone }) {
  return (
    <article className="card stat">
      <IconTile icon={icon} tone={tone} />
      <div className="stat-body"><p>{label}</p><strong>{value}</strong></div>
      {detail && <small>{detail}</small>}
    </article>
  )
}

export function EmptyState({ title, detail, icon = Component }) {
  return <div className="empty-state"><IconTile icon={icon} /><strong>{title}</strong><p>{detail}</p></div>
}

export function Progress({ value, label }) {
  return <div className="progress-track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}>
    <div style={{ width: `${value}%` }} />
  </div>
}

export function Select({ children, ...props }) {
  return <span className="select-wrap"><select {...props}>{children}</select><ChevronDown size={16} aria-hidden="true" /></span>
}

export function Modal({ title, children, onClose }) {
  const dialog = useRef(null)
  useEffect(() => {
    dialog.current.showModal()
  }, [])

  return (
    <dialog
      ref={dialog}
      className="modal"
      aria-labelledby="modal-title"
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
    >
      <div className="modal-inner">
        <div className="modal-heading"><h2 id="modal-title">{title}</h2><button type="button" className="icon-button" onClick={onClose} aria-label="Close dialog" autoFocus><X size={19} /></button></div>
        {children}
      </div>
    </dialog>
  )
}

export function Toasts() {
  const { toasts, dismissToast } = useKudos()
  return (
    <div className="toast-stack">
      {toasts.map(({ id, message, type }) => (
        <div key={id} className={`toast toast-${type}`} role={type === 'error' ? 'alert' : 'status'}>
          {type === 'error' ? <CircleAlert size={21} /> : <CheckCircle2 size={21} />}
          <span>{message}</span><button type="button" aria-label="Dismiss notification" onClick={() => dismissToast(id)}><X size={17} /></button>
        </div>
      ))}
    </div>
  )
}
