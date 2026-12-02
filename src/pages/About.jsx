import { BookOpen, Gift, GraduationCap, HeartHandshake, LibraryBig, Scale, ShieldCheck, Sparkles, Target, TrendingUp, Users } from 'lucide-react'
import library from '../assets/library.webp'
import { brandName } from '../components/Brand.jsx'
import { HeroBanner, Reveal } from '../components/Experience.jsx'
import { IconTile, SectionHeading } from '../components/ui.jsx'

const concepts = [
  [Scale, 'Adams’ Equity Theory', 'Employees compare their contributions and rewards with those of others. Published points and badge criteria help faculty see how recognition is awarded, and department counts give HR a starting point for reviewing access to recognition.'],
  [HeartHandshake, 'Herzberg’s Two-Factor Theory', 'Recognition and achievement can motivate people through the work itself. Peer nominations and badges acknowledge accomplishments such as effective teaching and student mentoring.'],
  [Target, 'Vroom’s Expectancy Theory', 'People are more likely to invest effort if they see how performance can lead to valued outcomes. Category rules, approval status, and visible reward prices connect those steps.'],
  [LibraryBig, 'Total Rewards Model', 'A reward package can include recognition, development, and benefits. The catalogue illustrates choices such as a book allowance, course sponsorship, and additional leave.'],
  [Users, 'Employee Engagement', 'The Recognition Wall lets colleagues participate by giving praise, reacting, and commenting. It gives everyone a way to highlight contributions from across campus.'],
  [TrendingUp, 'Performance Management', 'Structured nomination categories and required reasons for manual awards create a record of specific contributions that HR can review.'],
  [Sparkles, 'Employee Motivation and Retention', 'Visible appreciation and a choice of rewards may strengthen a sense of belonging. The prototype demonstrates those practices for classroom discussion.'],
]

const workflow = [
  [HeartHandshake, 'Recognize a colleague', 'Faculty describe a specific contribution and choose a recognition category.'],
  [ShieldCheck, 'Review the nomination', 'HR checks the submission before it appears on the Recognition Wall.'],
  [Sparkles, 'Earn points and badges', 'Approved recognition credits published points and counts toward badge criteria.'],
  [Gift, 'Choose a reward', 'Faculty can spend earned points on benefits and professional development.'],
]

export default function About() {
  return (
    <div className="page-flow about-page">
      <HeroBanner title="Building a culture where every contribution matters." label="About the project"
        icon={GraduationCap} image={library} variant="about"
        description="An academic project exploring how recognition and rewards can make faculty contributions more visible." />
      <section className="card panel about-intro">
        <IconTile icon={GraduationCap} size={29} />
        <div>
          <h2>{brandName} – Employee Rewards &amp; Recognition System</h2>
          <dl><div><dt>Course</dt><dd>HRM204 – Compensation Management</dd></div><div><dt>Institution</dt><dd>Lovely Professional University</dd></div></dl>
        </div>
      </section>
      <Reveal className="two-column about-research">
        <section className="card panel about-copy"><IconTile icon={LibraryBig} tone="violet" /><h2>Research background</h2><p>Compensation management considers how pay, benefits, development and recognition work together. This project applies those ideas to the academic workplace, where contributions such as mentoring and service can be difficult to see.</p></section>
        <section className="card panel about-copy"><IconTile icon={Target} tone="teal" /><h2>Project objectives</h2><p>Make recognition criteria visible, give faculty a way to appreciate colleagues, and demonstrate how documented, flexible rewards can reinforce valued work.</p></section>
      </Reveal>
      <div className="two-column">
        <section className="card panel about-copy"><IconTile icon={BookOpen} tone="blue" /><h2>Problem statement</h2><p>Traditional employee reward systems may lack transparency, structured recognition, and employee participation. This can affect motivation, satisfaction, and engagement.</p></section>
        <section className="card panel about-copy"><IconTile icon={Sparkles} tone="violet" /><h2>Proposed solution</h2><p>A digital platform makes reward criteria visible and gives colleagues a way to recognize each other. HR reviews nominations, and faculty can earn achievement badges and redeem points for flexible rewards.</p></section>
      </div>
      <Reveal>
        <section className="card panel about-workflow">
          <SectionHeading title="From appreciation to reward" />
          <ol>{workflow.map(([Icon, title, description]) => <li key={title}><IconTile icon={Icon} /><div><h3>{title}</h3><p>{description}</p></div></li>)}</ol>
        </section>
      </Reveal>
      <section className="page-flow" aria-label="HRM concepts implemented">
        <SectionHeading title="HRM concepts in practice" description="How the design connects compensation and motivation theory to day-to-day faculty work." />
        <div className="two-column">
          {concepts.map(([Icon, title, description]) => <Reveal key={title}><article className="card panel concept-card"><IconTile icon={Icon} /><div><h3>{title}</h3><p>{description}</p></div></article></Reveal>)}
        </div>
      </section>
      <Reveal className="two-column">
        <section className="card panel about-copy"><IconTile icon={Gift} tone="amber" /><h2>Compensation management</h2><p>Point values model a transparent reward policy. The catalogue shows how learning, recognition and time-off benefits can sit alongside financial compensation.</p></section>
        <section className="card panel about-copy"><IconTile icon={TrendingUp} tone="teal" /><h2>Expected organizational benefits</h2><p>More visible appreciation and clearer criteria could encourage participation, give HR a record of contributions, and support motivation and retention. These are intended benefits for discussion.</p></section>
      </Reveal>
      <aside className="form-summary about-disclaimer">
        <IconTile icon={ShieldCheck} /><div><strong>Academic prototype</strong><p>{brandName} is inspired by HRM research and is independent of Lovely Professional University’s official platforms. Employee records, reward policies, and reward values are fictional. The app includes no confidential survey responses.</p></div>
      </aside>
    </div>
  )
}
