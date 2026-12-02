import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  Award, Bell, ChartNoAxesCombined, ChevronDown, ChevronRight, CircleHelp, ClipboardCheck,
  Gift, HeartHandshake, LayoutDashboard, Menu, MessageSquareHeart, PanelLeftClose, PanelLeftOpen,
  Repeat2, Settings2, ShieldCheck, Users, X,
} from 'lucide-react'
import { useKudos } from '../context/KudosContext.jsx'
import { categoryById } from '../data/catalog.js'
import { shortDate } from '../utils/metrics.js'
import { brandName, BrandMark } from './Brand.jsx'
import { AnimatedPage } from './Experience.jsx'
import { Avatar, EmptyState, IconTile, Toasts } from './ui.jsx'

const employeeLinks = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/give', label: 'Give Recognition', icon: HeartHandshake },
  { to: '/wall', label: 'Recognition Wall', icon: MessageSquareHeart },
  { to: '/achievements', label: 'Achievements', icon: Award },
  { to: '/rewards', label: 'Rewards Store', icon: Gift },
  { to: '/hr', label: 'HR Admin', icon: ShieldCheck },
  { to: '/about', label: 'About Project', icon: CircleHelp },
]

const adminLinks = [
  { to: '/hr', label: 'Overview', icon: LayoutDashboard },
  { to: '/hr/nominations', label: 'Nominations', icon: ClipboardCheck },
  { to: '/hr/employees', label: 'Faculty directory', icon: Users },
  { to: '/hr/analytics', label: 'Analytics', icon: ChartNoAxesCombined },
  { to: '/hr/settings', label: 'Demo settings', icon: Settings2 },
]

export default function Shell() {
  const { data, employees, employee, pending, isAdmin } = useKudos()
  const [compact, setCompact] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [popover, setPopover] = useState('')
  const [seen, setSeen] = useState([])
  const { pathname } = useLocation()
  const links = isAdmin ? adminLinks : employeeLinks
  const home = isAdmin ? '/hr' : '/'
  const switchTo = isAdmin ? '/' : '/hr'
  const switchLabel = isAdmin ? 'Switch to Employee' : 'Switch to HR Admin'
  const workspaceName = isAdmin ? 'HR Workspace' : 'Employee Workspace'
  const current = links.find((link) => link.to === (pathname.toLowerCase().replace(/\/$/, '') || '/')) ?? links[0]
  const profile = isAdmin ? { name: 'HR Administrator', initials: 'HR', tone: 'violet' } : employee

  useEffect(() => {
    document.title = `${current.label} | ${brandName}`
    window.scrollTo(0, 0)
  }, [pathname, current.label])

  useEffect(() => {
    if (!popover && !mobileMenu) return
    function escape(event) {
      if (event.key === 'Escape') {
        setPopover('')
        setMobileMenu(false)
      }
    }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [popover, mobileMenu])

  function closeMenus() {
    setMobileMenu(false)
    setPopover('')
  }

  const notices = (isAdmin ? pending : data.nominations.filter((item) =>
    item.status !== 'pending' && (item.senderId === employee.id || (item.status === 'approved' && item.recipientId === employee.id))))
    .toSorted((a, b) => (b.reviewedAt ?? b.createdAt).localeCompare(a.reviewedAt ?? a.createdAt))
    .slice(0, 5)
  const hasUnread = notices.some((item) => !seen.includes(item.id))

  function showNotifications() {
    if (popover !== 'notifications') setSeen((previous) => [...new Set([...previous, ...notices.map((item) => item.id)])])
    setPopover(popover === 'notifications' ? '' : 'notifications')
  }

  return (
    <div className={`app-shell ${isAdmin ? 'hr-workspace' : ''} ${compact ? 'sidebar-compact' : ''} ${mobileMenu ? 'mobile-menu-open' : ''}`}>
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault()
        document.getElementById('main-content')?.focus()
      }}>Skip to content</a>
      {mobileMenu && <button className="mobile-scrim" aria-label="Close menu" onClick={() => setMobileMenu(false)} />}
      <aside className="sidebar">
        <div className="brand-row">
          <NavLink to={home} className="brand" title={workspaceName} aria-label={`${brandName} ${workspaceName}`} onClick={closeMenus}>
            <BrandMark />
            <span className="sidebar-copy"><strong>{brandName}</strong><small>{isAdmin ? 'HR Workspace' : 'Rewards & Recognition'}</small></span>
          </NavLink>
          <button className="icon-button mobile-close" aria-label="Close menu" onClick={() => setMobileMenu(false)}><X size={21} /></button>
        </div>

        <nav className="sidebar-nav" aria-label={workspaceName}>
          <p className="nav-label sidebar-copy">{isAdmin ? 'ADMINISTRATION' : 'WORKSPACE'}</p>
          {links.map(({ to, label, icon: Icon }, index) => (
            <div className={!isAdmin && index === 5 ? 'nav-entry nav-settings-start' : 'nav-entry'} key={to}>
              {!isAdmin && index === 5 && <p className="nav-label nav-label-second sidebar-copy">SETTINGS</p>}
              <NavLink to={to} end className="nav-link" title={label} onClick={closeMenus}
                aria-label={to === '/hr/nominations' && pending.length ? `${label} (${pending.length} pending)` : label}>
                <Icon size={19} strokeWidth={1.8} /><span className="sidebar-copy">{label}</span>
                {to === '/hr/nominations' && pending.length > 0 && <span className="nav-count sidebar-copy" aria-hidden="true">{pending.length}</span>}
              </NavLink>
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <NavLink to={switchTo} className="role-button" title={switchLabel} aria-label={switchLabel} onClick={closeMenus}>
            <span className="role-icon"><Repeat2 size={19} /></span>
            <span className="sidebar-copy"><strong>{isAdmin ? 'Employee Workspace' : 'HR Workspace'}</strong><small>{switchLabel}</small></span>
          </NavLink>
        </div>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <div className="breadcrumb">
            <button className="icon-button desktop-menu" aria-expanded={!compact} aria-label={compact ? 'Expand sidebar' : 'Collapse sidebar'} onClick={() => setCompact(!compact)}>{compact ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}</button>
            <button className="icon-button mobile-menu" aria-label="Open menu" aria-expanded={mobileMenu} onClick={() => setMobileMenu(true)}><Menu size={22} /></button>
            <span className="breadcrumb-divider" />
            <span className="breadcrumb-root">{workspaceName}</span><ChevronRight className="breadcrumb-root" size={14} />
            <strong>{current.label}</strong>
          </div>
          <div className="top-actions">
            <button className="icon-button bell-button" aria-label="Notifications" aria-expanded={popover === 'notifications'} onClick={showNotifications}>
              <Bell size={21} strokeWidth={1.9} />{hasUnread && <span className="unread-dot" />}
            </button>
            <span className="breadcrumb-divider profile-divider" />
            <button className="profile-button" aria-label={isAdmin ? 'HR administrator profile' : 'Employee profile'} aria-expanded={popover === 'profile'} onClick={() => setPopover(popover === 'profile' ? '' : 'profile')}>
              <Avatar person={profile} /><span className="profile-text"><strong>{profile.name}</strong><small>{isAdmin ? 'Human Resources' : profile.designation}</small></span><ChevronDown size={14} />
            </button>
          </div>
          {popover && <button className="popover-scrim" aria-label="Dismiss menu" onClick={() => setPopover('')} />}
          {popover === 'notifications' && (
            <div className="popover notifications">
              <h2>Notifications</h2>
              {notices.length === 0 ? <EmptyState title="You’re all caught up" detail="Recognition updates will appear here." icon={Bell} /> :
                <ul>{notices.map((item) => (
                  <li key={item.id}><IconTile icon={categoryById[item.categoryId].icon} tone={categoryById[item.categoryId].tone} size={17} />
                    <span><strong>{categoryById[item.categoryId].name}</strong><small>
                      {isAdmin ? `Awaiting review for ${employees[item.recipientId].name}` : item.recipientId === employee.id ? `Received from ${employees[item.senderId].name}` : `Nomination ${item.status}`}
                    </small><small>{shortDate(item.reviewedAt ?? item.createdAt)}</small></span>
                  </li>
                ))}</ul>}
              <NavLink className="text-link" to={isAdmin ? '/hr/nominations' : '/wall'} onClick={closeMenus}>{isAdmin ? 'Review nominations' : 'Open recognition wall'}</NavLink>
            </div>
          )}
          {popover === 'profile' && (
            <div className="popover profile-popover">
              <h2>{profile.name}</h2>
              <p>{isAdmin ? 'Human Resources' : profile.department}</p>
              {!isAdmin && <p>{profile.designation} · {profile.id}</p>}
              <NavLink to={switchTo} className="button button-secondary" onClick={closeMenus}><Repeat2 size={16} />{switchLabel}</NavLink>
            </div>
          )}
        </header>

        <main className="main-content" id="main-content" tabIndex={-1}><AnimatedPage key={pathname}><Outlet /></AnimatedPage></main>
        <footer className="workspace-footer"><span>{brandName} · Employee Rewards &amp; Recognition</span><span>HRM204 Academic Prototype</span></footer>
      </div>
      <Toasts />
    </div>
  )
}
