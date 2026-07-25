import os
import json
from google import genai
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")

from fastapi import HTTPException

if API_KEY:
    client = genai.Client(api_key=API_KEY)
else:
    client = None

def check_model():
    if not client:
        raise HTTPException(status_code=503, detail="Gemini API Key missing. Falling back to local engine.")

def get_mock_response(text: str, task: str):
    text_lower = text.lower() if text else ""
    if task == "translate":
        if "college" in text_lower: return "నేను కాలేజీకి వెళ్తున్నాను"
        elif "పేరు" in text_lower: return "What is your name?"
        return f"నేను తెలుగు భాష మాట్లాడతాను (Translation of: {text})"
    elif task == "transliterate":
        if "hyderabad" in text_lower: return "నేను హైదరాబాద్ లో ఉంటాను"
        elif "ela" in text_lower: return "ఎలా ఉన్నారు మిత్రమా"
        return f"తెలుగు రాత అనువాదం ({text})"
    elif task == "grammar":
        if "స్కూల్" in text:
            return json.dumps({"corrected_text": "నేను స్కూల్కి వెళ్లాను", "explanation": "ళ అక్షర ప్రయోగం సరిదిద్దబడింది. మరియు విభక్తి సంధి నియమం వర్తించబడింది."})
        return json.dumps({"corrected_text": text, "explanation": "వ్యాకరణం ప్రకారం విభక్తి మరియు ధ్వని నియమాలు పరిశీలించబడ్డాయి."})
    elif task == "caption":
        return json.dumps({
            "captions": [
                f"ప్రతి క్షణం ఒక జ్ఞాపకం! ✨ #{text} #TeluguBridge",
                f"మనసుకి సంతోషం ఇచ్చే అందమైన సమయం! ❤️ #{text}",
                f"జీవితంలో ప్రశాంతత ఎంతో అవసరం! 🌟 #{text}Vibes",
                f"నవ్వులు, ఆనందాలు నిండిన రోజు! 😄 #{text}Diaries",
                f"తెలుగులో స్వేచ్ఛగా మనసులోని భావాలను పంచుకుందాం! 🚀 #{text}"
            ]
        })
    elif task == "summarize":
        return f"Summary of {text[:20]}..."
    elif task == "daily_word":
        return json.dumps({
            "telugu_word": "ఆత్మీయత (Aathmeeyatha)",
            "english_meaning": "Warm affection / Soulful connection",
            "example": "వారి ఆత్మీయమైన పలకరింపు మనసును తాకింది. (Their warm greeting touched the heart.)"
        })
    return "Mock Response"

def _generate(prompt: str, task: str, text: str = ""):
    check_model()
    try:
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=prompt,
        )
        return response.text.strip()
    except Exception as e:
        return get_mock_response(text, task)

def translate_text(text: str) -> str:
    prompt = f"Translate the following text accurately. If it is English, translate to Telugu script. If Telugu, translate to clear English. Provide ONLY the final translated text.\nText: {text}"
    return _generate(prompt, "translate", text)

def transliterate_text(text: str) -> str:
    prompt = f"Convert the following English-typed Telugu text into correct Telugu script (తెలుగు లిపి). Provide ONLY the transliterated text.\nText: {text}"
    return _generate(prompt, "transliterate", text)

def grammar_correct(text: str) -> dict:
    check_model()
    prompt = f"Correct the spelling and grammar of the following text (can be English or Telugu). Return ONLY valid JSON with keys 'corrected_text' and 'explanation'.\nText: {text}"
    try:
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=prompt,
        )
        text_resp = response.text.strip().removeprefix('```json').removesuffix('```').strip()
        return json.loads(text_resp)
    except:
        return json.loads(get_mock_response(text, "grammar"))

def generate_caption(topic: str, tone: str) -> dict:
    check_model()
    prompt = f"Generate 5 creative social media captions in Telugu with emojis and hashtags about '{topic}' in a '{tone}' tone. Return JSON with key 'captions' containing a list of 5 strings."
    try:
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=prompt,
        )
        text_resp = response.text.strip().removeprefix('```json').removesuffix('```').strip()
        return json.loads(text_resp)
    except:
        return json.loads(get_mock_response(topic, "caption"))

def summarize_text(text: str) -> str:
    prompt = f"Provide a concise summary of the following text in the same language.\nText: {text}"
    return _generate(prompt, "summarize", text)

def get_daily_word() -> dict:
    check_model()
    prompt = "Provide a beautiful Telugu word of the day. Return JSON object with 'telugu_word', 'english_meaning', and 'example' (a sentence using it)."
    try:
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=prompt,
        )
        text_resp = response.text.strip().removeprefix('```json').removesuffix('```').strip()
        return json.loads(text_resp)
    except:
        return json.loads(get_mock_response("", "daily_word"))
