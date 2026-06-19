import axios from 'axios'

const API_BASE_URL = 'https://repoq.onrender.com'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 120000,
  headers: {
    'Content-Type': 'application/json'
  }
})

/**
 * Sends a GitHub repository URL to the backend for AI analysis.
 * @param {string} githubUrl
 * @returns {Promise<object>} analysis result
 */
export async function analyzeRepository(githubUrl) {
  try {
    const response = await api.post('/analyze', { github_url: githubUrl })
    return response.data
  } catch (error) {
    if (error.response) {
      const message =
        error.response.data?.message ||
        error.response.data?.detail ||
        'The server could not analyze this repository.'
      throw new Error(message)
    } else if (error.request) {
      throw new Error('Could not reach the backend. Make sure it is running on http://127.0.0.1:8000.')
    } else {
      throw new Error(error.message || 'Something went wrong while analyzing the repository.')
    }
  }
}

export default api
