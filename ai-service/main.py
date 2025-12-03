import os
import json
import re
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()
api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    print("❌ Critical Error: No API Key found")

genai.configure(api_key=api_key)

selected_model = "gemini-2.5-flash"

print(f"🤖 SELECTED MODEL: {selected_model}")
model = genai.GenerativeModel(selected_model)

app = FastAPI()

class TextRequest(BaseModel):
    text: str

@app.get("/")
def health_check():
    return {"status": "AI Active", "model": selected_model}

@app.post("/analyze")
def analyze_sentiment(request: TextRequest):
    print(f"📥 Input: {request.text}")

    try:
        prompt = f"""
        You are a JSON API. Answer ONLY with valid JSON.
        Analyze sentiment for: "{request.text}"
        
        Format:
        {{
            "sentiment": "positive/negative/neutral",
            "confidence": 0.9,
            "summary": "short summary"
        }}
        """

        response = model.generate_content(prompt)
        
        
        raw_text = response.text.strip()
        clean_text = raw_text.replace("```json", "").replace("```", "").strip()
        
        print(f"🤖 Output: {clean_text}")

        try:
            result_json = json.loads(clean_text)
        except json.JSONDecodeError:
            result_json = {"sentiment": "unknown", "summary": clean_text, "error": "Parse Error"}

        return {
            "analysis": result_json,
            "processed_by": selected_model,
            "provider": "Google"
        }

    except Exception as e:
        print(f"❌ Error: {str(e)}")
        
        raise HTTPException(status_code=500, detail=str(e))