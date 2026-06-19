import React from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiFile, FiFolder, FiStar } from 'react-icons/fi'

export default function RepositoryInfoCard({ repositoryName, message, files = [], folders = [], importantFiles = [] }) {
  const stats = [
    { label: 'Folders', value: folders.length, icon: FiFolder },
    { label: 'Files', value: files.length, icon: FiFile },
    { label: 'Key Files', value: importantFiles.length, icon: FiStar }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      className="glass-strong relative overflow-hidden rounded-2xl p-6 sm:p-8"
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-violet-500/20 blur-3xl" />

      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-grad-primary shadow-glow">
            <FiGithub className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-white">{repositoryName || 'Repository'}</h2>
            <p className="mt-0.5 text-sm text-slate-400">{message || 'Analysis complete.'}</p>
          </div>
        </div>

        <div className="flex gap-3">
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className="glass flex flex-col items-center rounded-xl px-4 py-2.5 min-w-[84px]">
              <Icon className="mb-1 h-4 w-4 text-cyan-300" />
              <span className="font-display text-lg font-bold text-white">{value}</span>
              <span className="text-[11px] uppercase tracking-wide text-slate-500">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
