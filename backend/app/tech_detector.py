import os
import json


def detect_tech_stack(repo_path: str):

    tech = set()

    # -----------------------------
    # package.json Detection
    # -----------------------------
    package = os.path.join(repo_path, "package.json")

    if os.path.exists(package):

        try:

            with open(package, "r", encoding="utf-8") as f:
                data = json.load(f)

            deps = {}

            deps.update(data.get("dependencies", {}))
            deps.update(data.get("devDependencies", {}))

            names = [name.lower() for name in deps.keys()]

            # Base Technologies
            tech.add("Node.js")
            tech.add("JavaScript")

            # Frameworks
            if "react" in names:
                tech.add("React")

            if "next" in names:
                tech.add("Next.js")

            if "vue" in names:
                tech.add("Vue.js")

            if "@angular/core" in names:
                tech.add("Angular")

            if "express" in names:
                tech.add("Express.js")

            if "@nestjs/core" in names:
                tech.add("NestJS")

            # Language
            if "typescript" in names:
                tech.add("TypeScript")

            # CSS
            if "tailwindcss" in names:
                tech.add("Tailwind CSS")

            if "bootstrap" in names:
                tech.add("Bootstrap")

            # Database
            if "mongoose" in names:
                tech.add("MongoDB")

            if "mongodb" in names:
                tech.add("MongoDB")

            if "pg" in names:
                tech.add("PostgreSQL")

            if "mysql" in names:
                tech.add("MySQL")

            if "redis" in names:
                tech.add("Redis")

        except Exception:
            pass

    # -----------------------------
    # README Detection
    # -----------------------------
    readme = os.path.join(repo_path, "README.md")

    if os.path.exists(readme):

        try:

            with open(readme, "r", encoding="utf-8") as f:
                text = f.read().lower()

            if "react is a javascript library" in text:
                tech.add("React")

            if "next.js" in text:
                tech.add("Next.js")

            if "vue" in text:
                tech.add("Vue.js")

            if "angular" in text:
                tech.add("Angular")

            if "fastapi" in text:
                tech.add("FastAPI")

            if "django" in text:
                tech.add("Django")

            if "flask" in text:
                tech.add("Flask")

        except Exception:
            pass

    # -----------------------------
    # Python Detection
    # -----------------------------
    requirements = os.path.join(repo_path, "requirements.txt")

    if os.path.exists(requirements):

        try:

            with open(requirements, "r", encoding="utf-8") as f:
                text = f.read().lower()

            tech.add("Python")

            if "fastapi" in text:
                tech.add("FastAPI")

            if "flask" in text:
                tech.add("Flask")

            if "django" in text:
                tech.add("Django")

        except Exception:
            pass

    # -----------------------------
    # Java
    # -----------------------------
    if os.path.exists(os.path.join(repo_path, "pom.xml")):
        tech.add("Java")
        tech.add("Spring Boot")

    # -----------------------------
    # Go
    # -----------------------------
    if os.path.exists(os.path.join(repo_path, "go.mod")):
        tech.add("Go")

    # -----------------------------
    # Rust
    # -----------------------------
    if os.path.exists(os.path.join(repo_path, "Cargo.toml")):
        tech.add("Rust")

    # -----------------------------
    # Docker
    # -----------------------------
    if os.path.exists(os.path.join(repo_path, "Dockerfile")):
        tech.add("Docker")

    if os.path.exists(os.path.join(repo_path, "docker-compose.yml")):
        tech.add("Docker Compose")

    # -----------------------------
    # GitHub Actions
    # -----------------------------
    if os.path.exists(os.path.join(repo_path, ".github")):
        tech.add("GitHub Actions")

    # -----------------------------
    # Package Manager
    # -----------------------------
    if os.path.exists(os.path.join(repo_path, "yarn.lock")):
        tech.add("Yarn")

    if os.path.exists(os.path.join(repo_path, "package-lock.json")):
        tech.add("npm")

    if os.path.exists(os.path.join(repo_path, "pnpm-lock.yaml")):
        tech.add("pnpm")

    # -----------------------------
    # Folder Detection
    # -----------------------------
    folders = os.listdir(repo_path)

    if "packages" in folders:
        tech.add("Monorepo")

    if "compiler" in folders and "packages" in folders:
        tech.add("React")

    if "src" in folders:
        tech.add("Source Code")

    if "app" in folders:
        tech.add("Application")

    return sorted(list(tech))