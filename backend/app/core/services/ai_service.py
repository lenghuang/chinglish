import os
from openai import AsyncOpenAI

client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))

async def summarize_text(text: str) -> str:
    """Call OpenAI to summarize user text."""
    response = await client.chat.completions.create(
        model="gpt-4-turbo-preview",
        messages=[
            {"role": "system", "content": "Summarize text concisely."},
            {"role": "user", "content": text},
        ],
        max_tokens=120,
    )
    return response.choices[0].message.content.strip()