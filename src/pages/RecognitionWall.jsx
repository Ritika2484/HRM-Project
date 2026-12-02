import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, HeartHandshake, MessageCircle, Search, Send } from 'lucide-react'
import { Avatar, EmptyState, IconTile, PageHeading, Select } from '../components/ui.jsx'
import { useKudos } from '../context/KudosContext.jsx'
import { categories, categoryById } from '../data/catalog.js'
import { formatPoints, fullDate } from '../utils/metrics.js'

function RecognitionPost({ post }) {
  const { employee, employees, run } = useKudos()
  const [commentsOpen, setCommentsOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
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

  return (
    <article className="card panel recognition-post">
      <div className="post-heading">
        <div className="post-byline">
          <Avatar person={sender} />
          <div><p><strong>{sender.name}</strong> recognized <strong>{recipient.name}</strong></p><time dateTime={post.reviewedAt}>{fullDate(post.reviewedAt)}</time></div>
        </div>
        <span className="points-pill">+{formatPoints(post.points)} pts</span>
      </div>
      <div className="post-recipient"><Avatar person={recipient} size="small" /><span>{recipient.name} · {recipient.department}</span></div>
      <div className="post-category"><IconTile icon={category.icon} tone={category.tone} size={16} /><strong>{category.name}</strong></div>
      <p className="post-message">{post.message}</p>
      <div className="post-actions">
        <button className={`reaction-button ${liked ? 'reaction-active' : ''}`} aria-pressed={liked} aria-label={liked ? `Unlike, ${post.likes.length} likes` : `Like, ${post.likes.length} likes`} onClick={() => run({ type: 'like', nominationId: post.id })}><Heart size={19} fill={liked ? 'currentColor' : 'none'} /> {post.likes.length} {post.likes.length === 1 ? 'like' : 'likes'}</button>
        <button className="reaction-button" aria-expanded={commentsOpen} aria-controls={`comments-${post.id}`} onClick={() => setCommentsOpen(!commentsOpen)}><MessageCircle size={19} /> {post.comments.length} {post.comments.length === 1 ? 'comment' : 'comments'}</button>
      </div>
      {commentsOpen && (
        <div className="comments" id={`comments-${post.id}`}>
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
        </div>
      )}
    </article>
  )
}

export default function RecognitionWall() {
  const { approved, employees } = useKudos()
  const [query, setQuery] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const search = query.trim().toLowerCase()
  const posts = approved.filter((post) => (!categoryId || post.categoryId === categoryId) &&
    [employees[post.senderId].name, employees[post.recipientId].name].some((name) => name.toLowerCase().includes(search)))
    .sort((a, b) => b.reviewedAt.localeCompare(a.reviewedAt))

  return (
    <div className="page-flow">
      <PageHeading title="Recognition wall" description="See how faculty are making a difference across campus.">
        <Link to="/give" className="button button-primary"><HeartHandshake size={18} /> Give Recognition</Link>
      </PageHeading>
      <section className="feed">
        <div className="card filters">
          <label className="search-field"><Search size={18} /><input aria-label="Search by sender or recipient" type="search" value={query} placeholder="Search employees…" onChange={(event) => setQuery(event.target.value)} /></label>
          <Select aria-label="Filter by category" value={categoryId} onChange={(event) => setCategoryId(event.target.value)}>
            <option value="">All categories</option>
            {categories.map((category) => <option value={category.id} key={category.id}>{category.name}</option>)}
          </Select>
        </div>
        <small className="result-count" role="status">{posts.length} {posts.length === 1 ? 'recognition' : 'recognitions'}</small>
        {posts.length ? posts.map((post) => <RecognitionPost post={post} key={post.id} />) : (
          <div className="card"><EmptyState icon={HeartHandshake} title="No recognitions found" detail={approved.length ? 'Try another name or choose a different category.' : 'Approved recognitions will appear here.'} /></div>
        )}
      </section>
    </div>
  )
}
