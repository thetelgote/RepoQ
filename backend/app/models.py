from typing import List, Dict

from pydantic import BaseModel, HttpUrl


class AnalyzeRequest(BaseModel):
    github_url: HttpUrl


class AnalyzeResponse(BaseModel):

    success: bool

    repository_name: str

    message: str

    folders: List[str]

    files: List[str]

    important_files: List[str]

    tech_stack: List[str]

    readme: str

    project_summary: str

    folder_explanation: List[Dict]

    resume_points: List[str]

    interview_questions: List[str]

    complexity_score: str