
def build_ai_context(repository_name: str, parsed_data: dict):

    context = f"""
Repository Name:
{repository_name}

Technology Stack:
{', '.join(parsed_data['tech_stack'])}

Folders:
{', '.join(parsed_data['folders'])}

Important Files:
{', '.join(parsed_data['important_files'])}

README:

{parsed_data['readme'][:5000]}
"""

    return context.strip()