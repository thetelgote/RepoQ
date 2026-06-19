from app.ai import analyze_with_ai

context = """
Repository:
React

Technology:
React
JavaScript
TypeScript

README:
React is a JavaScript library for building user interfaces.
"""

result = analyze_with_ai(context)

print(result)