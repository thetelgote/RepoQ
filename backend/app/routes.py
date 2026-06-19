from fastapi import APIRouter, HTTPException

from app.models import AnalyzeRequest, AnalyzeResponse
from app.github import clone_repository
from app.parser import parse_repository
from app.analyzer import build_ai_context
from app.ai import analyze_with_ai

router = APIRouter()


@router.post(
    "/analyze",
    response_model=AnalyzeResponse,
    tags=["Repository Analysis"]
)
def analyze_repository(request: AnalyzeRequest):

    try:

        # Clone Repository
        repo = clone_repository(str(request.github_url))

        # Parse Repository
        parsed = parse_repository(repo["repository_path"])

        # Build AI Context
        context = build_ai_context(
            repo["repository_name"],
            parsed
        )

        # AI Analysis
        ai_result = analyze_with_ai(context)

        return AnalyzeResponse(
            success=True,
            repository_name=repo["repository_name"],
            message="Repository analyzed successfully.",
            folders=parsed["folders"],
            files=parsed["files"],
            important_files=parsed["important_files"],
            tech_stack=parsed["tech_stack"],
            readme=parsed["readme"][:3000],
            project_summary=ai_result.get("project_summary", ""),
            folder_explanation=ai_result.get("folder_explanation", []),
            resume_points=ai_result.get("resume_points", []),
            interview_questions=ai_result.get("interview_questions", []),
            complexity_score=ai_result.get("complexity_score", "")
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )