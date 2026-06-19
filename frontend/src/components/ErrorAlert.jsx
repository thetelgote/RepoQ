import React from 'react'
import { motion } from 'framer-motion'
import { FiAlertTriangle, FiX } from 'react-icons/fi'

export default function ErrorAlert({ message, onClose }) {
  if (!message) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: -10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.98 }}
      className="mx-auto flex w-full max-w-2xl items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-5 py-4 text-left"
      role="alert"
    >
      <FiAlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-rose-400" />
      <div className="flex-1">
        <p className="font-display text-sm font-semibold text-rose-300">Analysis failed</p>
        <p className="mt-0.5 text-sm text-rose-400/90">{message}</p>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          aria-label="Dismiss error"
          className="rounded-md p-1 text-rose-400 transition-colors hover:bg-rose-500/20"
        >
          <FiX className="h-4 w-4" />
        </button>
      )}
    </motion.div>
  )
}
