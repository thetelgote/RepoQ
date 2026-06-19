# GitScope AI — Frontend

A modern, glassmorphic, dark-themed React + Vite dashboard that talks to the GitScope AI backend to analyze any public GitHub repository.

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- Framer Motion
- Axios
- React Icons

## Getting Started

```bash
npm install
npm run dev
```

The app runs on `http://localhost:5173` and expects the backend to be running on `http://127.0.0.1:8000` (see `src/services/api.js` to change this).

## Build

```bash
npm run build
npm run preview
```

## Backend Contract

`POST /analyze`

```json
{ "github_url": "https://github.com/facebook/react" }
```

Expected response:

```json
{
  "success": true,
  "repository_name": "",
  "message": "",
  "folders": [],
  "files": [],
  "important_files": [],
  "tech_stack": [],
  "readme": "",
  "project_summary": "",
  "folder_explanation": [],
  "resume_points": [],
  "interview_questions": [],
  "complexity_score": ""
}
```

## Project Structure

```
frontend/
  src/
    components/   reusable UI components
    pages/        route-level pages (Home)
    services/     axios API client
    styles/       global Tailwind styles
    App.jsx
    main.jsx
```
