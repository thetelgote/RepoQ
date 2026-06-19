import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiFolder, FiChevronDown } from 'react-icons/fi'

function normalizeEntry(entry, index) {
  if (typeof entry === 'string') {
    return { name: `Folder ${index + 1}`, explanation: entry }
  }
  return {
    name: entry.folder || entry.name || entry.path || `Folder ${index + 1}`,
    explanation: entry.explanation || entry.description || entry.summary || 'No explanation provided.'
  }
}

export default function FolderTree({ folders = [], folderExplanation = [] }) {
  const [openIndex, setOpenIndex] = useState(0)

  const entries =
    folderExplanation.length > 0
      ? folderExplanation.map(normalizeEntry)
      : folders.map((f, i) => normalizeEntry(f, i))

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass rounded-2xl p-6 sm:p-8"
    >
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-grad-primary shadow-glow">
          <FiFolder className="h-5 w-5 text-white" />
        </div>
        <h3 className="font-display text-lg font-semibold text-white">Folder Explanation</h3>
      </div>

      {entries.length === 0 ? (
        <p className="text-sm text-slate-500">No folder structure was returned.</p>
      ) : (
        <div className="space-y-2">
          {entries.map((entry, i) => {
            const isOpen = openIndex === i
            return (
              <div key={entry.name + i} className="overflow-hidden rounded-xl border border-white/8 bg-base-900/40">
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-left transition-colors hover:bg-white/5"
                  aria-expanded={isOpen}
                >
                  <span className="font-mono text-sm font-medium text-slate-200">{entry.name}</span>
                  <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
                    <FiChevronDown className="h-4 w-4 text-slate-500" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <p className="border-t border-white/8 px-4 py-3.5 text-sm leading-relaxed text-slate-400">
                        {entry.explanation}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}
