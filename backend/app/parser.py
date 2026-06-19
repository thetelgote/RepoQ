import os

from app.tech_detector import detect_tech_stack
from app.utils import (
    read_text_file,
    read_json_file,
    list_directories,
    list_files,
)

IMPORTANT_FILES = [
    "README.md",
    "package.json",
    "requirements.txt",
    "Dockerfile",
    "docker-compose.yml",
    "pom.xml",
    "go.mod",
    "Cargo.toml",
    "setup.py",
]


def parse_repository(repo_path: str):
    result = {}

    # README
    result["readme"] = read_text_file(
        os.path.join(repo_path, "README.md")
    )

    # package.json
    result["package_json"] = read_json_file(
        os.path.join(repo_path, "package.json")
    )

    # requirements.txt
    result["requirements"] = read_text_file(
        os.path.join(repo_path, "requirements.txt")
    )

    # Dockerfile
    result["dockerfile"] = read_text_file(
        os.path.join(repo_path, "Dockerfile")
    )

    # Important files
    result["important_files"] = [
        file_name
        for file_name in IMPORTANT_FILES
        if os.path.exists(os.path.join(repo_path, file_name))
    ]

    # Root folders
    result["folders"] = list_directories(repo_path)

    # Root files
    result["files"] = list_files(repo_path)

    # Detect Tech Stack
    result["tech_stack"] = detect_tech_stack(repo_path)

    return result