import React from 'react'
import { motion } from 'framer-motion'
import { FiFileText } from 'react-icons/fi'

export default function SummaryCard({ summary, repositoryName }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.5 }}
      className="glass rounded-2xl p-6 sm:p-8"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-grad-primary shadow-glow">
          <FiFileText className="h-5 w-5 text-white" />
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-white">Project Summary</h3>
          {repositoryName && <p className="text-xs text-slate-500">{repositoryName}</p>}
        </div>
      </div>
      <p className="whitespace-pre-line text-sm leading-relaxed text-slate-400">
        {summary || 'No summary was returned for this repository.'}
      </p>
    </motion.div>
  )
}
