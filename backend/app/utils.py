import os
import json


def file_exists(file_path: str) -> bool:
    """
    Check whether a file exists.
    """
    return os.path.isfile(file_path)


def read_text_file(file_path: str) -> str:
    """
    Read a text file safely.
    """

    if not file_exists(file_path):
        return ""

    try:
        with open(file_path, "r", encoding="utf-8") as file:
            return file.read()

    except Exception:
        return ""


def read_json_file(file_path: str):

    if not file_exists(file_path):
        return {}

    try:
        with open(file_path, "r", encoding="utf-8") as file:
            return json.load(file)

    except Exception:
        return {}


def list_directories(path: str):

    folders = []

    if not os.path.exists(path):
        return folders

    for item in os.listdir(path):

        full_path = os.path.join(path, item)

        if os.path.isdir(full_path):
            folders.append(item)

    return sorted(folders)


def list_files(path: str):

    files = []

    if not os.path.exists(path):
        return files

    for item in os.listdir(path):

        full_path = os.path.join(path, item)

        if os.path.isfile(full_path):
            files.append(item)

    return sorted(files)