import React from 'react'
import { motion } from 'framer-motion'
import { FiLayers } from 'react-icons/fi'

export default function TechStackCard({ techStack = [] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.5, delay: 0.05 }}
      className="glass rounded-2xl p-6 sm:p-8"
    >
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-grad-primary shadow-glow">
          <FiLayers className="h-5 w-5 text-white" />
        </div>
        <h3 className="font-display text-lg font-semibold text-white">Tech Stack</h3>
      </div>

      {techStack.length === 0 ? (
        <p className="text-sm text-slate-500">No technologies detected.</p>
      ) : (
        <div className="flex flex-wrap gap-2.5">
          {techStack.map((tech, i) => (
            <motion.span
              key={tech + i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.08, y: -2 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="rounded-full border border-violet-400/30 bg-violet-500/10 px-3.5 py-1.5 font-mono text-xs font-medium text-violet-200"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      )}
    </motion.div>
  )
}
