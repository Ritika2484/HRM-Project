import { BookOpen, GraduationCap, HeartHandshake, LibraryBig, Scale, ShieldCheck, Sparkles, Target, TrendingUp, Users } from 'lucide-react'
import { brandName } from '../components/Brand.jsx'
import { IconTile, PageHeading, SectionHeading } from '../components/ui.jsx'

const concepts = [
  [Scale, 'Adams’ Equity Theory', 'Employees compare their contributions and rewards with those of others. Published points and badge criteria help faculty see how recognition is awarded, and department counts give HR a starting point for reviewing access to recognition.'],
  [HeartHandshake, 'Herzberg’s Two-Factor Theory', 'Recognition and achievement can motivate people through the work itself. Peer nominations and badges acknowledge accomplishments such as effective teaching and student mentoring.'],
  [Target, 'Vroom’s Expectancy Theory', 'People are more likely to invest effort if they see how performance can lead to valued outcomes. Category rules, approval status, and visible reward prices connect those steps.'],
  [LibraryBig, 'Total Rewards Model', 'A reward package can include recognition, development, and benefits. The catalogue illustrates choices such as a book allowance, course sponsorship, and additional leave.'],
  [Users, 'Employee Engagement', 'The Recognition Wall lets colleagues participate by giving praise, reacting, and commenting. It gives everyone a way to highlight contributions from across campus.'],
  [TrendingUp, 'Performance Management', 'Structured nomination categories and required reasons for manual awards create a record of specific contributions that HR can review.'],
  [Sparkles, 'Employee Motivation and Retention', 'Visible appreciation and a choice of rewards may strengthen a sense of belonging. The prototype demonstrates those practices for classroom discussion.'],
]

export default function About() {
  return (
    <div className="page-flow">
      <PageHeading title="About the project" description="An academic prototype for HRM204 Compensation Management." />
      <section className="card panel about-intro">
        <IconTile icon={GraduationCap} size={29} />
        <div>
          <h2>{brandName} – Employee Rewards &amp; Recognition System</h2>
          <dl><div><dt>Course</dt><dd>HRM204 – Compensation Management</dd></div><div><dt>Institution</dt><dd>Lovely Professional University</dd></div></dl>
        </div>
      </section>
      <div className="two-column">
        <section className="card panel about-copy"><IconTile icon={BookOpen} tone="blue" /><h2>Problem statement</h2><p>Traditional employee reward systems may lack transparency, structured recognition, and employee participation. This can affect motivation, satisfaction, and engagement.</p></section>
        <section className="card panel about-copy"><IconTile icon={Sparkles} tone="violet" /><h2>Proposed solution</h2><p>A digital platform makes reward criteria visible and gives colleagues a way to recognize each other. HR reviews nominations, and faculty can earn achievement badges and redeem points for flexible rewards.</p></section>
      </div>
      <section className="page-flow" aria-label="HRM concepts implemented">
        <SectionHeading title="HRM concepts in practice" description="How the design connects compensation and motivation theory to day-to-day faculty work." />
        <div className="two-column">
          {concepts.map(([Icon, title, description]) => <article className="card panel concept-card" key={title}><IconTile icon={Icon} /><div><h3>{title}</h3><p>{description}</p></div></article>)}
        </div>
      </section>
      <aside className="form-summary about-disclaimer">
        <IconTile icon={ShieldCheck} /><div><strong>Academic prototype</strong><p>{brandName} is inspired by HRM research and is independent of Lovely Professional University’s official platforms. Employee records, reward policies, and reward values are fictional. The app includes no confidential survey responses.</p></div>
      </aside>
    </div>
  )
}
