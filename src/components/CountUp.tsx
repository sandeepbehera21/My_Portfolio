import { useEffect, useMemo, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../lib/interactions'

/**
 * Splits a display value like "40%" or "<40ms" into the parts around its
 * number, so only the digits animate and the units stay put.
 *
 * Not every number is a quantity to count up to. A threshold like "<100ms"
 * would flicker through false claims ("<12ms") on its way up, and an
 * identifier like "AES-256" would read as "AES-222" mid-animation. Those are
 * rendered literally instead.
 */
function parse(value: string) {
  const m = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/)
  if (!m) return null
  const [, prefix, digits, suffix] = m

  // Comparison operators make the figure a bound, not a measurement, and a
  // worded prefix ("AES-") makes it a name. Neither should animate.
  if (/[<>≈~±]/.test(prefix) || /[A-Za-z]/.test(prefix)) return null

  return {
    prefix,
    suffix,
    target: parseFloat(digits),
    decimals: (digits.split('.')[1] ?? '').length,
  }
}

/**
 * Counts up to a numeric value the first time it scrolls into view.
 * Renders the literal string for assistive tech and for anything non-numeric,
 * and skips the animation entirely under reduced-motion.
 *
 * `animate` defaults to off. A portfolio number is usually a spec or a claim
 * ("60 FPS", "100%", "24+"), and a count-up shows a smaller, false value for
 * the whole duration — "80%" while claiming 100%, "53" while claiming 60 FPS.
 * Pass animate explicitly for figures where the journey is the point.
 */
export default function CountUp({
  value,
  duration = 1100,
  animate = false,
}: {
  value: string
  duration?: number
  animate?: boolean
}) {
  const parsed = useMemo(() => parse(value), [value])
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const [current, setCurrent] = useState(0)

  const animatable = Boolean(parsed) && !reduced && animate

  useEffect(() => {
    if (!animatable || !parsed) return
    const target = parsed
    const el = ref.current
    if (!el) return

    let raf = 0
    const observer = new IntersectionObserver(
      entries => {
        if (!entries[0].isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration)
          // easeOutCubic — quick off the mark, settles gently on the figure
          setCurrent(target.target * (1 - Math.pow(1 - p, 3)))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [animatable, parsed, duration])

  if (!animatable || !parsed) {
    return <span ref={ref}>{value}</span>
  }

  return (
    <span ref={ref}>
      <span aria-hidden="true">
        {parsed.prefix}
        {current.toFixed(parsed.decimals)}
        {parsed.suffix}
      </span>
      {/* Screen readers get the settled value, never a mid-animation number */}
      <span className="sr-only">{value}</span>
    </span>
  )
}
