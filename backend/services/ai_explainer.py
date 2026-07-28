from google import genai
import os

gen_key = os.getenv("ai_key")
client = genai.Client(api_key=gen_key)

model = "gemma-4-31b-it"


def generate_explanation(results):

    prompt = f"""
You are a cybersecurity expert.

Analyze these website scan results:

{results}

Explain the result in ONLY TWO simple sentences.

Mention:
- Why the website is safe or risky.
- Mention the most important security findings.

Keep the language simple.
"""

    try:
        #response = model.generate_content(prompt)
        response = client.models.generate_content(
            model = model,
            contents = prompt,
        )
        return response.text
    except Exception:
        return "AI explanation is temporarily unavailable because the Gemini API quota has been exceeded. Please try again later."