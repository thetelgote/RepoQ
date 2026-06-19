import React from 'react'
import { FiCpu, FiHeart } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/5 px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2">
          <FiCpu className="h-4 w-4 text-violet-400" />
          <span className="font-display text-sm font-semibold text-slate-300">
            GitScope <span className="text-gradient">AI</span>
          </span>
        </div>
        <p className="flex items-center gap-1.5 text-xs text-slate-500">
          Built with <FiHeart className="h-3.5 w-3.5 text-rose-400" /> for developers who read less and ship more.
        </p>
        <p className="text-xs text-slate-600">© {new Date().getFullYear()} GitScope AI</p>
      </div>
    </footer>
  )
}
