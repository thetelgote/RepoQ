import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiSearch, FiGithub } from 'react-icons/fi'

export default function SearchBar({ onAnalyze, isLoading }) {
  const [url, setUrl] = useState('')
  const [touched, setTouched] = useState(false)

  const isValid = /^https?:\/\/(www\.)?github\.com\/[\w.-]+\/[\w.-]+\/?$/.test(url.trim())

  const handleSubmit = (e) => {
    e.preventDefault()
    setTouched(true)
    if (!isValid || isLoading) return
    onAnalyze(url.trim())
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="mx-auto w-full max-w-2xl px-6"
    >
      <div className="glass-strong flex flex-col gap-3 rounded-2xl p-3 shadow-glow sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center gap-3 rounded-xl bg-base-900/60 px-4 py-3.5">
          <FiGithub className="h-5 w-5 flex-shrink-0 text-slate-500" />
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://github.com/facebook/react"
            className="w-full bg-transparent font-mono text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none"
            aria-label="GitHub Repository URL"
          />
        </div>

        <motion.button
          whileHover={{ scale: isLoading ? 1 : 1.03 }}
          whileTap={{ scale: isLoading ? 1 : 0.97 }}
          type="submit"
          disabled={isLoading}
          className="btn-primary w-full sm:w-auto"
        >
          <FiSearch className="h-4 w-4" />
          {isLoading ? 'Analyzing…' : 'Analyze Repository'}
        </motion.button>
      </div>

      {touched && !isValid && (
        <p className="mt-2 px-2 text-sm text-rose-400">
          Enter a valid GitHub repository URL, like https://github.com/owner/repo
        </p>
      )}
    </motion.form>
  )
}
