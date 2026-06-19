import json
import google.generativeai as genai

from app.config import GEMINI_API_KEY
from app.prompt import SYSTEM_PROMPT


genai.configure(api_key=GEMINI_API_KEY)

model = genai.GenerativeModel(
    "gemini-2.5-flash"
)


def analyze_with_ai(context: str):

    prompt = SYSTEM_PROMPT + "\n\n" + context

    response = model.generate_content(prompt)

    text = response.text.strip()

    # Remove markdown if Gemini returns it
    if text.startswith("```json"):
        text = text.replace("```json", "")
        text = text.replace("```", "").strip()

    elif text.startswith("```"):
        text = text.replace("```", "").strip()

    try:
        return json.loads(text)

    except Exception:

        return {
            "project_summary": text,
            "folder_explanation": [],
            "resume_points": [],
            "interview_questions": [],
            "complexity_score": "Unknown"
        }