'use client'

import { useEffect, useState } from 'react'
import { onCLS, onFCP, onINP, onLCP, onTTFB, type Metric } from 'web-vitals'
import './VitalsOverlay.css'

// Good / needs-improvement boundaries per web.dev/vitals thresholds.
const THRESHOLDS: Record<string, [number, number]> = {
  TTFB: [800, 1800],
  FCP: [1800, 3000],
  LCP: [2500, 4000],
  INP: [200, 500],
  CLS: [0.1, 0.25],
}

const METRIC_ORDER = ['TTFB', 'FCP', 'LCP', 'INP', 'CLS']

function rate(name: string, value: number) {
  const [good, needsImprovement] = THRESHOLDS[name]
  if (value <= good) return 'good'
  if (value <= needsImprovement) return 'needs-improvement'
  return 'poor'
}

function formatValue(name: string, value: number) {
  return name === 'CLS' ? value.toFixed(3) : `${Math.round(value)} ms`
}

// No separate root needed like ssr/ and ssg/ used — RSC hydrates the
// whole `document` as one tree, and Client Component boundaries are
// tracked explicitly by the framework, so there's no risk of this
// causing a markup mismatch the way an ad-hoc extra root would in plain SSR.
export function VitalsOverlay() {
  const [metrics, setMetrics] = useState<Record<string, number>>({})

  useEffect(() => {
    const handleMetric = (metric: Metric) => {
      console.log(`[web-vitals] ${metric.name}:`, metric.value.toFixed(3), metric)
      setMetrics((prev) => ({ ...prev, [metric.name]: metric.value }))
    }

    onTTFB(handleMetric)
    onFCP(handleMetric)
    onLCP(handleMetric, { reportAllChanges: true })
    onINP(handleMetric, { reportAllChanges: true })
    onCLS(handleMetric, { reportAllChanges: true })
  }, [])

  return (
    <aside className="vitals-overlay">
      <h3>Web Vitals</h3>
      <ul>
        {METRIC_ORDER.map((name) => {
          const value = metrics[name]
          return (
            <li key={name} className={value != null ? rate(name, value) : 'pending'}>
              <span className="name">{name}</span>
              <span className="value">
                {value != null ? formatValue(name, value) : '—'}
              </span>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}
