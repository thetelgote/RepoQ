import os
import uuid
from git import Repo
from urllib.parse import urlparse

TEMP_FOLDER = "temp_repos"


def get_repo_name(repo_url: str):
    path = urlparse(repo_url).path
    repo_name = path.strip("/").split("/")[-1]

    if repo_name.endswith(".git"):
        repo_name = repo_name[:-4]

    return repo_name


def clone_repository(repo_url: str):

    repo_name = get_repo_name(repo_url)

    unique_folder = f"{repo_name}_{uuid.uuid4().hex[:8]}"

    destination = os.path.join(
        TEMP_FOLDER,
        unique_folder
    )

    Repo.clone_from(repo_url, destination)

    return {
        "repository_name": repo_name,
        "repository_path": destination,
    }