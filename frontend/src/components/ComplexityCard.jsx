import React from 'react'
import { motion } from 'framer-motion'
import { FiActivity } from 'react-icons/fi'

function getComplexityStyle(score) {
  const normalized = String(score).toLowerCase()
  if (normalized.includes('low') || normalized.match(/^[1-3]/)) {
    return { color: 'text-emerald-300', bg: 'bg-emerald-500/10', border: 'border-emerald-400/30', bar: 'bg-emerald-400', pct: 30 }
  }
  if (normalized.includes('high') || normalized.match(/^[8-9]|10/)) {
    return { color: 'text-rose-300', bg: 'bg-rose-500/10', border: 'border-rose-400/30', bar: 'bg-rose-400', pct: 90 }
  }
  return { color: 'text-amber-300', bg: 'bg-amber-500/10', border: 'border-amber-400/30', bar: 'bg-amber-400', pct: 60 }
}

export default function ComplexityCard({ complexityScore }) {
  const style = getComplexityStyle(complexityScore || 'medium')

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass rounded-2xl p-6 sm:p-8"
    >
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-grad-primary shadow-glow">
          <FiActivity className="h-5 w-5 text-white" />
        </div>
        <h3 className="font-display text-lg font-semibold text-white">Complexity Score</h3>
      </div>

      <div className="flex items-center justify-between">
        <span className={`rounded-full border px-4 py-1.5 font-mono text-sm font-semibold ${style.color} ${style.bg} ${style.border}`}>
          {complexityScore || 'Not available'}
        </span>
      </div>

      <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-white/5">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${style.pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className={`h-full rounded-full ${style.bar}`}
        />
      </div>
    </motion.div>
  )
}
