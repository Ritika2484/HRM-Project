import { Suspense, useEffect, useState } from 'react'
import { Sparkles } from 'lucide-react'

export const brandName = 'RECOGNIFY'

export function BrandMark({ size = 23 }) {
  return <span className="brand-mark" aria-hidden="true"><Sparkles size={size} strokeWidth={2.1} /></span>
}

function LoadingScreen() {
  return (
    <div className="brand-loading" role="status">
      <span className="sr-only">Loading {brandName}…</span>
      <div className="brand-loading-content" aria-hidden="true">
        <BrandMark size={37} />
        <strong>{brandName}</strong>
        <span className="brand-loading-track"><span /></span>
      </div>
    </div>
  )
}

export function StartupLoader({ children }) {
  const [isOpening, setIsOpening] = useState(true)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => setIsOpening(false), reducedMotion ? 0 : 620)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <>
      {isOpening && <LoadingScreen />}
      <div inert={isOpening}>
        <Suspense fallback={isOpening ? null : <LoadingScreen />}>
          {children}
        </Suspense>
      </div>
    </>
  )
}
