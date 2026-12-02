import { lazy, Suspense, useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const Lottie = lazy(() => import('./LottieArtwork.jsx'))

export function AnimatedPage({ children }) {
  const reduced = useReducedMotion()
  return <motion.div className="route-content" initial={reduced ? false : { opacity: 0, y: 7 }}
    animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : .24 }}>{children}</motion.div>
}

export function Reveal({ children, className = '' }) {
  const reduced = useReducedMotion()
  return <motion.div className={className} initial={reduced ? false : { opacity: .65, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }}
    transition={{ duration: reduced ? 0 : .35 }}>{children}</motion.div>
}

export function HeroBanner({ title, description, label, icon: Icon, image, variant = '', art, children }) {
  return (
    <section className={`experience-hero hero-${variant}`}>
      {image && <img className="experience-photo" src={image} alt="" fetchPriority={variant === 'dashboard' ? 'high' : 'auto'} />}
      <div className="experience-hero-copy">
        {label && <p className="experience-eyebrow">{Icon && <Icon size={15} />} {label}</p>}
        <h1>{title}</h1>
        <p className="experience-description">{description}</p>
        {children}
      </div>
      {art}
    </section>
  )
}

export function FloatingArt({ image, fallback, animation, className = '', loop = false }) {
  const reduced = useReducedMotion()
  const [data, setData] = useState(null)

  useEffect(() => {
    if (!animation || reduced) return
    const controller = new AbortController()
    fetch(animation, { signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((result) => { if (!controller.signal.aborted) setData(result) })
      .catch(() => {})
    return () => controller.abort()
  }, [animation, reduced])

  const still = image ? <img src={image} alt="" decoding="async" /> : fallback
  return (
    <div aria-hidden="true" className={`floating-art ${className}`}>
      {animation && data && !reduced
        ? <Suspense fallback={still}><Lottie src={data} autoplay loop={loop} /></Suspense>
        : still}
    </div>
  )
}

export function ProgressRing({ value, label, size = '' }) {
  const reduced = useReducedMotion()
  return (
    <motion.div className={`progress-ring ${size}`} role="progressbar" aria-label={label}
      aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}
      initial={reduced ? false : { '--ring-value': '0%' }} animate={{ '--ring-value': `${value}%` }}
      transition={{ duration: reduced ? 0 : .75 }}>
      <span aria-hidden="true">{value}%</span>
    </motion.div>
  )
}
