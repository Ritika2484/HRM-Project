import CountUp from 'react-countup'
import { useReducedMotion } from 'motion/react'
import { formatPoints } from '../utils/metrics.js'

export default function AnimatedCounter({ value }) {
  const reduced = useReducedMotion()
  if (typeof value !== 'number') return value
  if (reduced) return formatPoints(value)
  return <><span className="sr-only">{formatPoints(value)}</span><span aria-hidden="true">
    <CountUp end={value} duration={.65} preserveValue formattingFn={formatPoints} />
  </span></>
}
