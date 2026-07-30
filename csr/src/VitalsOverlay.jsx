import { useEffect, useState } from 'react'
import { onCLS, onFCP, onINP, onLCP, onTTFB } from 'web-vitals'
import './VitalsOverlay.css'

// Good / needs-improvement boundaries per web.dev/vitals thresholds.
const THRESHOLDS = {
  TTFB: [800, 1800],
  FCP: [1800, 3000],
  LCP: [2500, 4000],
  INP: [200, 500],
  CLS: [0.1, 0.25],
}

const METRIC_ORDER = ['TTFB', 'FCP', 'LCP', 'INP', 'CLS']

function rate(name, value) {
  const [good, needsImprovement] = THRESHOLDS[name]
  if (value <= good) return 'good'
  if (value <= needsImprovement) return 'needs-improvement'
  return 'poor'
}

function formatValue(name, value) {
  return name === 'CLS' ? value.toFixed(3) : `${Math.round(value)} ms`
}

export default function VitalsOverlay() {
  const [metrics, setMetrics] = useState({})

  useEffect(() => {
    const handleMetric = (metric) => {
      console.log(`[web-vitals] ${metric.name}:`, metric.value.toFixed(3), metric)
      setMetrics((prev) => ({ ...prev, [metric.name]: metric.value }))
    }

    // reportAllChanges lets LCP/CLS/INP update live instead of only firing
    // once on page hide/unload, so the overlay is useful during dev.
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
