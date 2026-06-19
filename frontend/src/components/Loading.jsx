import React from 'react'
import { motion } from 'framer-motion'
import { FiCpu } from 'react-icons/fi'

const steps = [
  'Cloning repository structure…',
  'Reading important files…',
  'Detecting tech stack…',
  'Generating AI insights…'
]

export default function Loading() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="mx-auto flex w-full max-w-md flex-col items-center gap-6 px-6 py-16 text-center"
    >
      <div className="relative flex h-20 w-20 items-center justify-center">
        <motion.span
          animate={{ rotate: 360 }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-violet-400 border-r-cyan-400"
        />
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-grad-primary shadow-glow"
        >
          <FiCpu className="h-6 w-6 text-white" />
        </motion.div>
      </div>

      <div>
        <p className="font-display text-lg font-semibold text-white">Analyzing repository</p>
        <p className="mt-1 text-sm text-slate-500">This may take a moment, GitScope is reasoning over the codebase.</p>
      </div>

      <ul className="w-full space-y-2 text-left">
        {steps.map((step, i) => (
          <motion.li
            key={step}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.25, duration: 0.4 }}
            className="glass flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm text-slate-400"
          >
            <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-400" />
            {step}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  )
}
