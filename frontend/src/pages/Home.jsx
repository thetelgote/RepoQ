import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import SearchBar from '../components/SearchBar.jsx'
import Loading from '../components/Loading.jsx'
import ErrorAlert from '../components/ErrorAlert.jsx'
import RepositoryInfoCard from '../components/RepositoryInfoCard.jsx'
import SummaryCard from '../components/SummaryCard.jsx'
import TechStackCard from '../components/TechStackCard.jsx'
import FolderTree from '../components/FolderTree.jsx'
import ResumeCard from '../components/ResumeCard.jsx'
import InterviewCard from '../components/InterviewCard.jsx'
import ComplexityCard from '../components/ComplexityCard.jsx'
import Footer from '../components/Footer.jsx'
import ScrollToTop from '../components/ScrollToTop.jsx'

import { analyzeRepository } from '../services/api.js'

export default function Home() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  const handleAnalyze = async (githubUrl) => {
    setIsLoading(true)
    setError('')
    setResult(null)
    try {
      const data = await analyzeRepository(githubUrl)
      if (data.success === false) {
        throw new Error(data.message || 'The repository could not be analyzed.')
      }
      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <SearchBar onAnalyze={handleAnalyze} isLoading={isLoading} />

      <div className="mt-8 px-6">
        <AnimatePresence mode="wait">
          {isLoading && <Loading key="loading" />}
          {!isLoading && error && (
            <ErrorAlert key="error" message={error} onClose={() => setError('')} />
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {!isLoading && result && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="mx-auto max-w-6xl space-y-6 px-6 py-12"
          >
            <RepositoryInfoCard
              repositoryName={result.repository_name}
              message={result.message}
              files={result.files}
              folders={result.folders}
              importantFiles={result.important_files}
            />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <SummaryCard summary={result.project_summary} repositoryName={result.repository_name} />
              <TechStackCard techStack={result.tech_stack} />
            </div>

            <FolderTree folders={result.folders} folderExplanation={result.folder_explanation} />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <ResumeCard resumePoints={result.resume_points} />
              <InterviewCard interviewQuestions={result.interview_questions} />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <ComplexityCard complexityScore={result.complexity_score} />
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <Footer />
      <ScrollToTop />
    </div>
  )
}
