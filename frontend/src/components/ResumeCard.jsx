import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiAward, FiCopy, FiCheck } from 'react-icons/fi'

export default function ResumeCard({ resumePoints = [] }) {
  const [copiedIndex, setCopiedIndex] = useState(-1)
  const [copiedAll, setCopiedAll] = useState(false)

  const handleCopy = async (text, index) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedIndex(index)
      setTimeout(() => setCopiedIndex(-1), 1500)
    } catch {
      // clipboard unavailable, silently ignore
    }
  }

  const handleCopyAll = async () => {
    try {
      await navigator.clipboard.writeText(resumePoints.map((p) => `• ${p}`).join('\n'))
      setCopiedAll(true)
      setTimeout(() => setCopiedAll(false), 1500)
    } catch {
      // clipboard unavailable, silently ignore
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass rounded-2xl p-6 sm:p-8"
    >
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-grad-primary shadow-glow">
            <FiAward className="h-5 w-5 text-white" />
          </div>
          <h3 className="font-display text-lg font-semibold text-white">Resume Points</h3>
        </div>
        {resumePoints.length > 0 && (
          <button
            onClick={handleCopyAll}
            className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-400 transition-colors hover:border-white/20 hover:text-white"
          >
            {copiedAll ? <FiCheck className="h-3.5 w-3.5 text-cyan-400" /> : <FiCopy className="h-3.5 w-3.5" />}
            {copiedAll ? 'Copied' : 'Copy all'}
          </button>
        )}
      </div>

      {resumePoints.length === 0 ? (
        <p className="text-sm text-slate-500">No resume points were generated.</p>
      ) : (
        <ul className="space-y-2.5">
          {resumePoints.map((point, i) => (
            <li
              key={i}
              className="group flex items-start justify-between gap-3 rounded-lg border border-white/8 bg-base-900/40 px-4 py-3"
            >
              <p className="text-sm leading-relaxed text-slate-300">{point}</p>
              <button
                onClick={() => handleCopy(point, i)}
                aria-label="Copy resume point"
                className="flex-shrink-0 rounded-md p-1.5 text-slate-500 transition-colors hover:bg-white/10 hover:text-cyan-300"
              >
                {copiedIndex === i ? <FiCheck className="h-4 w-4 text-cyan-400" /> : <FiCopy className="h-4 w-4" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  )
}
