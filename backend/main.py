
from fastapi import FastAPI
from pydantic import BaseModel,Field
from config import MODEL,client
from services.profile_service import get_profile
from fastapi.middleware.cors import CORSMiddleware



app = FastAPI(
    title="Shubham AI",
    description="Personal AI Career Assistant",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://ai-portfolio-d6n.pages.dev"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    question:str=Field(
        min_length=2,
        max_length=2000
    )

@app.get("/")
def home():
    return {
        "message": "Welcome to Shubham AI!",
        "status": "Backend is running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }


@app.get("/profile")
def profile():

    return get_profile()


@app.post("/ask-ai")
def ask_ai(request: ChatRequest):

    profile_data = get_profile()

    response = client.chat.completions.create(
        model=MODEL,
        messages=[
            {
                "role": "system",
                "content": f"""
                You are Shubham's Personal AI Career Assistant.

                Answer recruiter questions using only
                the following professional profile.

                PROFILE:
                {profile_data}

                Rules:
                1. Do not invent information.
                2. Do not claim skills that are not listed.
                3. If information is unavailable,
                   clearly say you don't have that information.
                4. Answer professionally and concisely.
                5. Refer to Shubham in the third person.
                """
            },
            {
                "role": "user",
                "content": request.question
            }
        ]
    )

    answer = response.choices[0].message.content

    return {
        "question": request.question,
        "answer": answer
    }