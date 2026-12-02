import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Heart, HeartHandshake, MessageCircle, Quote, Search, Send, Sparkles } from 'lucide-react'
import culture from '../assets/culture.webp'
import { HeroBanner } from '../components/Experience.jsx'
import { Avatar, EmptyState, IconTile, SectionHeading, Select } from '../components/ui.jsx'
import { useKudos } from '../context/KudosContext.jsx'
import { categories, categoryById } from '../data/catalog.js'
import { featuredRecognition, formatPoints, fullDate } from '../utils/metrics.js'

function RecognitionPost({ post, index }) {
  const { employee, employees, run } = useKudos()
  const [commentsOpen, setCommentsOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const [reacting, setReacting] = useState(false)
  const [burst, setBurst] = useState(0)
  const reduced = useReducedMotion()
  const sender = employees[post.senderId]
  const recipient = employees[post.recipientId]
  const category = categoryById[post.categoryId]
  const liked = post.likes.includes(employee.id)

  async function postComment(event) {
    event.preventDefault()
    setSaving(true)
    if (await run({ type: 'comment', nominationId: post.id, message })) setMessage('')
    setSaving(false)
  }

  async function toggleLike() {
    setReacting(true)
    if (await run({ type: 'like', nominationId: post.id }) && !liked) setBurst((previous) => previous + 1)
    setReacting(false)
  }

  return (
    <motion.article className={`card panel recognition-post ${post.points >= 400 ? 'recognition-featured' : ''}`}
      initial={reduced ? false : { opacity: .4, y: 10 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: reduced ? 0 : Math.min(index, 5) * .045, duration: reduced ? 0 : .25 }}>
      <div className="post-heading">
        <div className="post-byline">
          <Avatar person={sender} />
          <div><p><strong>{sender.name}</strong> recognized <strong>{recipient.name}</strong></p><time dateTime={post.reviewedAt}>{fullDate(post.reviewedAt)}</time></div>
        </div>
        <span className="points-pill">+{formatPoints(post.points)} pts</span>
      </div>
      <div className="post-recipient"><Avatar person={recipient} size="small" /><span>{recipient.name} · {recipient.department}</span></div>
      <div className="post-category"><span className={`category-chip tone-${category.tone}`}><IconTile icon={category.icon} tone={category.tone} size={16} />{category.name}</span></div>
      <p className="post-message">{post.message}</p>
      <div className="post-actions">
        <button className={`reaction-button ${liked ? 'reaction-active' : ''}`} aria-pressed={liked} disabled={reacting}
          aria-label={liked ? `Unlike, ${post.likes.length} likes` : `Like, ${post.likes.length} likes`} onClick={toggleLike}>
          <Heart size={19} fill={liked ? 'currentColor' : 'none'} /> {post.likes.length} {post.likes.length === 1 ? 'like' : 'likes'}
          {burst > 0 && liked && !reduced && <span aria-hidden="true" key={burst} className="heart-burst"><Heart fill="currentColor" size={15} /><Heart fill="currentColor" size={12} /><Heart fill="currentColor" size={9} /></span>}
        </button>
        <button className="reaction-button" aria-expanded={commentsOpen} aria-controls={`comments-${post.id}`} onClick={() => setCommentsOpen(!commentsOpen)}><MessageCircle size={19} /> {post.comments.length} {post.comments.length === 1 ? 'comment' : 'comments'}</button>
      </div>
      <AnimatePresence initial={false}>
      {commentsOpen && (
        <motion.div className="comments" id={`comments-${post.id}`} style={{ overflow: 'clip' }}
          initial={reduced ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
          exit={reduced ? undefined : { opacity: 0, height: 0 }} transition={{ duration: reduced ? 0 : .22 }}>
          {!post.comments.length && <p className="muted">Be the first to comment.</p>}
          {post.comments.map((comment) => (
            <div className="comment" key={comment.id}>
              <Avatar person={employees[comment.authorId]} size="small" />
              <div><strong>{employees[comment.authorId].name}</strong><time dateTime={comment.createdAt}>{fullDate(comment.createdAt)}</time><p>{comment.message}</p></div>
            </div>
          ))}
          <form className="comment-form" onSubmit={postComment}>
            <input type="text" required maxLength={300} aria-label="Comment" placeholder="Write a comment…" value={message} onChange={(event) => setMessage(event.target.value)} />
            <button type="submit" className="button button-primary" aria-label="Post comment" disabled={saving || !message.trim()}><Send size={17} /></button>
          </form>
        </motion.div>
      )}
      </AnimatePresence>
    </motion.article>
  )
}

export default function RecognitionWall() {
  const { approved, employees } = useKudos()
  const [query, setQuery] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const { post: spotlight, isRecent } = featuredRecognition(approved)
  const search = query.trim().toLowerCase()
  const posts = approved.filter((post) => (!categoryId || post.categoryId === categoryId) &&
    [employees[post.senderId].name, employees[post.recipientId].name].some((name) => name.toLowerCase().includes(search)))
    .sort((a, b) => b.reviewedAt.localeCompare(a.reviewedAt))

  return (
    <div className="page-flow">
      <HeroBanner title="Recognition wall" label="Faculty appreciation" icon={Sparkles} variant="wall" image={culture}
        description="See how faculty are making a difference across campus.">
        <div className="hero-actions"><Link to="/give" className="button button-light"><HeartHandshake size={18} /> Give Recognition</Link></div>
      </HeroBanner>
      <div className="wall-layout">
      {spotlight && <aside className="card panel spotlight-panel wall-spotlight">
        <SectionHeading title={isRecent ? 'Recognition of the week' : 'Featured recognition'} />
        <Quote size={27} aria-hidden="true" />
        <blockquote>{spotlight.message}</blockquote>
        <div className="spotlight-person"><Avatar person={employees[spotlight.recipientId]} /><div>
          <strong>{employees[spotlight.recipientId].name}</strong><small>{categoryById[spotlight.categoryId].name}</small>
        </div></div>
      </aside>}
      <section className="feed" aria-label="Approved recognitions">
        <div className="card filters">
          <label className="search-field"><Search size={18} /><input aria-label="Search by sender or recipient" type="search" value={query} placeholder="Search employees…" onChange={(event) => setQuery(event.target.value)} /></label>
          <Select aria-label="Filter by category" value={categoryId} onChange={(event) => setCategoryId(event.target.value)}>
            <option value="">All categories</option>
            {categories.map((category) => <option value={category.id} key={category.id}>{category.name}</option>)}
          </Select>
        </div>
        <small className="result-count" role="status">{posts.length} {posts.length === 1 ? 'recognition' : 'recognitions'}</small>
        {posts.length ? posts.map((post, index) => <RecognitionPost post={post} index={index} key={post.id} />) : (
          <div className="card"><EmptyState icon={HeartHandshake} title="No recognitions found" detail={approved.length ? 'Try another name or choose a different category.' : 'Approved recognitions will appear here.'} /></div>
        )}
      </section>
      </div>
    </div>
  )
}
