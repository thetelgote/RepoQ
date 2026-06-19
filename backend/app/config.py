from dotenv import load_dotenv
import os

# Load .env file
load_dotenv()

# Gemini API Key
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

# Temporary repository folder
TEMP_REPO_PATH = "temp_repos"

# API Information
API_TITLE = "GitScope AI Backend"
API_VERSION = "1.0.0"
API_DESCRIPTION = "AI-powered GitHub Repository Analyzer"