from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from backend.routes.stt_routes import router as stt_router

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(stt_router)

# 🔊 Serve audio files
app.mount("/audio", StaticFiles(directory="audio_responses"), name="audio")

@app.get("/")
def home():
    return {"message": "Voice AI Agent is running 🚀"}