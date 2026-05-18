from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="SEO Audit API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SEORequest(BaseModel):
    page_title: str
    meta_description: str
    h1_text: str
    page_content: str
    image_alt_count: int
    image_total_count: int

@app.get("/")
def home():
    return {"message": "SEO Audit API is running"}

@app.post("/audit-seo")
def audit_seo(data: SEORequest):
    score = 0
    suggestions = []

    title_length = len(data.page_title)
    meta_length = len(data.meta_description)
    word_count = len(data.page_content.split())

    if 30 <= title_length <= 60:
        score += 20
    else:
        suggestions.append("Keep the page title between 30 and 60 characters.")

    if 120 <= meta_length <= 160:
        score += 20
    else:
        suggestions.append("Keep the meta description between 120 and 160 characters.")

    if data.h1_text.strip():
        score += 15
    else:
        suggestions.append("Add one clear H1 heading.")

    if word_count >= 300:
        score += 20
    else:
        suggestions.append("Add more useful page content. Aim for at least 300 words.")

    if data.image_total_count == 0:
        score += 10
    elif data.image_alt_count == data.image_total_count:
        score += 15
    else:
        suggestions.append("Add alt text to all important images.")

    if data.page_title.lower() in data.h1_text.lower() or data.h1_text.lower() in data.page_title.lower():
        score += 10
    else:
        suggestions.append("Make sure your H1 and title are clearly aligned.")

    if score >= 80:
        grade = "Good"
    elif score >= 50:
        grade = "Needs Improvement"
    else:
        grade = "Poor"

    return {
        "seo_score": score,
        "grade": grade,
        "title_length": title_length,
        "meta_description_length": meta_length,
        "word_count": word_count,
        "image_alt_count": data.image_alt_count,
        "image_total_count": data.image_total_count,
        "suggestions": suggestions
    }