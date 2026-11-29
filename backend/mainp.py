import os
from typing import List, Optional
from groq import Groq
from google import genai
from google.genai import types

# اختياري: لو مثبّت python-dotenv هيقرأ المفاتيح من ملف .env بجانب الملف ده
try:
    from dotenv import load_dotenv
    env_path = os.path.join(os.path.dirname(__file__), ".env")
    if os.path.exists(env_path):
        load_dotenv(dotenv_path=env_path)
    else:
        load_dotenv()
except ImportError:
    pass

# أسماء الموديلات في مكان واحد، لأن مزودي الخدمة يوقفون الموديلات القديمة من وقت لآخر.
GROQ_MODEL = os.environ.get("GROQ_MODEL", "openai/gpt-oss-120b")
GEMINI_MODEL = os.environ.get("GEMINI_MODEL", "gemini-3.8-flash")


def _get_key(name: str) -> str:
    """يرجّع المفتاح بعد حذف المسافات، أو نص فارغ لو غير موجود."""
    return os.environ.get(name, "").strip()


def _build_prompts(code_snippet: str, error_message: str, assistance_level: int):
    # بناء موجه النظام (System Prompt) لضمان التزام الموديل بفلسفة المشروع
    system_prompt = (
        "You are 'Debugging Detective', an interactive Python programming mentor. "
        "Your core principle is 'User Control and Agency'. Never immediately provide corrected code "
        "unless requested by the user at assistance level 4. Guide the student step-by-step. "
        f"The user has selected Assistance Level {assistance_level} "
        "(1: Diagnostic Probes, 2: Conceptual Hint, 3: Pseudocode, 4: Reveal Solution)."
    )
    user_prompt = f"Python Code:\n{code_snippet}\n\nError/Traceback:\n{error_message}"
    return system_prompt, user_prompt


def _build_turns(user_prompt: str, history: Optional[List[dict]], message: Optional[str]):
    """
    يبني المحادثة كاملة: الرسالة الأولى (الكود + الخطأ) ثم الردود السابقة (history)
    ثم رسالة الطالب الجديدة (message) إن وجدت.
    كل عنصر في history شكله: {"role": "user" | "assistant", "content": "..."}
    """
    turns = [{"role": "user", "content": user_prompt}]
    for t in history or []:
        if t.get("role") in ("user", "assistant") and t.get("content"):
            turns.append({"role": t["role"], "content": t["content"]})
    if message and message.strip():
        turns.append({"role": "user", "content": message.strip()})
    return turns


def _call_groq(system_prompt: str, turns: List[dict]) -> str:
    key = _get_key("GROQ_API_KEY")
    if not key:
        raise RuntimeError("GROQ_API_KEY غير موجود")
    client = Groq(api_key=key)
    completion = client.chat.completions.create(
        model=GROQ_MODEL,
        messages=[{"role": "system", "content": system_prompt}] + turns,
        temperature=0.3,
        # gpt-oss موديل reasoning: tokens التفكير تُحسب ضمن الحد
        max_completion_tokens=1500,
        reasoning_effort="low",
    )
    text = completion.choices[0].message.content
    if not text:
        raise RuntimeError("Groq رجّع رد فارغ")
    return text


def _call_gemini(system_prompt: str, turns: List[dict]) -> str:
    key = _get_key("GEMINI_API_KEY")
    if not key:
        raise RuntimeError("GEMINI_API_KEY غير موجود")
    client = genai.Client(api_key=key)
    response = client.models.generate_content(
        model=GEMINI_MODEL,
        contents=[
            types.Content(
                role="model" if t["role"] == "assistant" else "user",
                parts=[types.Part(text=t["content"])],
            )
            for t in turns
        ],
        config=types.GenerateContentConfig(
            system_instruction=system_prompt,
            temperature=0.3,
        ),
    )
    if not response.text:
        raise RuntimeError("Gemini رجّع رد فارغ")
    return response.text


def call_debugging_detective_ai(
    code_snippet: str,
    error_message: str,
    assistance_level: int,
    history: Optional[List[dict]] = None,
    message: Optional[str] = None,
):
    """
    مساعد الاستشاري البرمجي: يلتزم بمبدأ التحكم ومستويات المساعدة،
    مع التحويل التلقائي من Groq إلى Gemini عند أي فشل.
    """
    if assistance_level not in (1, 2, 3, 4):
        raise ValueError("assistance_level يجب أن يكون رقماً من 1 إلى 4")

    system_prompt, user_prompt = _build_prompts(code_snippet, error_message, assistance_level)
    turns = _build_turns(user_prompt, history, message)

    providers = [
        ("Groq API (Primary)", _call_groq),
        ("Google Gemini API (Fallback)", _call_gemini),
    ]
    errors = []
    for name, fn in providers:
        try:
            print(f"جاري إرسال الطلب إلى {name}...")
            return {"provider": name, "response": fn(system_prompt, turns)}
        except Exception as e:
            print(f"⚠️ فشل {name}: {e}")
            errors.append(f"{name}: {e}")

    raise RuntimeError("❌ فشلت كلا الخدمتين:\n" + "\n".join(errors))


if __name__ == "__main__":
    # الجزء ده بيشتغل فقط لما تشغّل الملف مباشرة، مش لما تستورد الدالة من ملف تاني
    missing = [k for k in ("GROQ_API_KEY", "GEMINI_API_KEY") if not _get_key(k)]
    if missing:
        print(f"تنبيه: المفاتيح دي مش موجودة: {', '.join(missing)} (حطها في ملف .env)")

    # كود تجريبي مشكل
    test_code = """
def calculate_averages(data):
    averages = []
    for i in range(len(data) + 1):
        avg = sum(data[i]) / len(data[i])
        averages.append(avg)
    return averages
"""
    test_error = "IndexError: list index out of range"
    level = 1  # مستوى المساعدة الأول: تحقيقات وتوجيه

    result = call_debugging_detective_ai(test_code, test_error, level)
    print(f"\n--- تم الرد بنجاح عبر: {result['provider']} ---")
    print(result['response'])
