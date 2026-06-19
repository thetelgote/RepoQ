import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiHelpCircle, FiCopy, FiCheck } from 'react-icons/fi'

export default function InterviewCard({ interviewQuestions = [] }) {
  const [copiedIndex, setCopiedIndex] = useState(-1)

  const handleCopy = async (text, index) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedIndex(index)
      setTimeout(() => setCopiedIndex(-1), 1500)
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
      transition={{ duration: 0.5, delay: 0.15 }}
      className="glass rounded-2xl p-6 sm:p-8"
    >
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-grad-primary shadow-glow">
          <FiHelpCircle className="h-5 w-5 text-white" />
        </div>
        <h3 className="font-display text-lg font-semibold text-white">Interview Questions</h3>
      </div>

      {interviewQuestions.length === 0 ? (
        <p className="text-sm text-slate-500">No interview questions were generated.</p>
      ) : (
        <ol className="space-y-2.5">
          {interviewQuestions.map((q, i) => (
            <li
              key={i}
              className="flex items-start justify-between gap-3 rounded-lg border border-white/8 bg-base-900/40 px-4 py-3"
            >
              <p className="text-sm leading-relaxed text-slate-300">
                <span className="mr-2 font-mono text-cyan-400">{String(i + 1).padStart(2, '0')}</span>
                {q}
              </p>
              <button
                onClick={() => handleCopy(q, i)}
                aria-label="Copy interview question"
                className="flex-shrink-0 rounded-md p-1.5 text-slate-500 transition-colors hover:bg-white/10 hover:text-cyan-300"
              >
                {copiedIndex === i ? <FiCheck className="h-4 w-4 text-cyan-400" /> : <FiCopy className="h-4 w-4" />}
              </button>
            </li>
          ))}
        </ol>
      )}
    </motion.div>
  )
}
