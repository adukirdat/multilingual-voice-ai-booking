# Real-Time Multilingual Voice AI Agent for Clinical Appointment Booking

## Overview

A sophisticated voice AI system that enables natural language appointment booking through a complete voice interaction loop. Users speak in their preferred language, the AI understands intent, performs actions, and responds with voice - creating a seamless conversational experience.

**Voice Interaction Loop:** `Voice Input` -> `Speech-to-Text` -> `Intent Detection` -> `AI Agent` -> `Tool Execution` -> `Text-to-Speech` -> `Voice Output`

## Features

### Voice Interaction
- **Real-time Speech-to-Text** using Faster-Whisper with optimized inference
- **Multilingual Text-to-Speech** supporting English, Hindi, and Tamil
- **Language Auto-Detection** with fallback handling
- **Audio Streaming** with efficient file handling

### Appointment Management
- **Complete Lifecycle:** Book, reschedule, and cancel appointments
- **Conflict Detection** prevents double-booking
- **Smart Memory** reuses context for incomplete information
- **Time Flexibility** supports natural time expressions ("tomorrow", "10am")

### Intelligence & Memory
- **Intent Recognition** for booking, rescheduling, and cancellation
- **Contextual Memory** with Redis-backed persistence (24h TTL)
- **State Management** tracks conversation history
- **Smart Fallbacks** for missing date/time information

### User Experience
- **Real-time UI** with live status indicators
- **Latency Tracking** for performance monitoring
- **Error Handling** with graceful degradation
- **Outbound Reminders** for scheduled appointments

### Performance
- **Sub-2s Response Time** average latency
- **Memory Efficiency** with singleton patterns
- **Scalable Architecture** ready for production deployment

## Architecture

### Processing Pipeline
```
Voice Input
    |
    v
Speech-to-Text (Faster-Whisper)
    |
    v
Language Detection
    |
    v
Intent Extraction
    |
    v
AI Agent Core
    |
    v
Tool Execution (Booking/Rescheduling/Cancellation)
    |
    v
Scheduler Engine
    |
    v
Response Generation
    |
    v
Text-to-Speech (gTTS)
    |
    v
Voice Output
```

### Component Architecture
- **Frontend:** React + TypeScript with real-time UI updates
- **Backend:** FastAPI with modular service architecture
- **AI Engine:** Custom agent with tool-based execution
- **Memory Layer:** Redis with intelligent key management
- **Audio Pipeline:** Optimized STT/TTS with caching

## Tech Stack

### Backend
- **Framework:** FastAPI (Python 3.11+)
- **Speech-to-Text:** Faster-Whisper (tiny model, int8 quantization)
- **Text-to-Speech:** Google Text-to-Speech (gTTS)
- **Language Detection:** langdetect with custom filtering
- **Memory:** Redis with 24-hour TTL
- **Agent:** Custom rule-based system with tool integration

### Frontend
- **Framework:** React 18.3.1 with TypeScript
- **UI Components:** Radix UI + Tailwind CSS
- **Animations:** Framer Motion
- **Audio:** MediaRecorder API for real-time recording
- **State Management:** React hooks with context

### Infrastructure
- **Communication:** HTTP/REST API
- **Audio Format:** WebM blob recording
- **File Storage:** Local filesystem with static serving
- **CORS:** Full cross-origin support
- **Error Handling:** Comprehensive try-catch with logging

## Memory Design

### Redis Key Structure
```
user:{user_id} -> {
    "last_text": "book appointment tomorrow at 10am",
    "language": "English",
    "intent": "book",
    "date": "tomorrow",
    "time": "10am"
}
```

### Memory Features
- **Persistence:** 24-hour TTL with automatic cleanup
- **Merging:** Updates merge with existing data (no overwrites)
- **Fallbacks:** Empty dict returns for missing keys
- **Error Resilience:** Graceful degradation on Redis failures
- **Singleton Client:** Efficient connection management

### Session Flow
1. **Initial Request:** Extract intent, date, time from speech
2. **Memory Lookup:** Fill missing values from previous context
3. **Agent Processing:** Execute appropriate tool based on intent
4. **Memory Update:** Store new conversation state
5. **Response Generation:** Create contextual reply

## Latency Breakdown

### Performance Metrics (Average)
- **Speech-to-Text:** ~1200ms (bottleneck)
- **Intent Detection:** ~50ms
- **Agent Processing:** ~100ms
- **Tool Execution:** ~50ms
- **Text-to-Speech:** ~300ms
- **Network Overhead:** ~200ms
- **Total Latency:** ~1900ms

### Optimization Strategies
- **Model Selection:** Tiny Whisper model with int8 quantization
- **Memory Operations:** In-memory processing with Redis
- **File Handling:** Direct byte stream processing
- **Connection Reuse:** Singleton patterns for clients

### Bottleneck Analysis
- **STT Dominance:** 63% of total latency
- **Improvement Options:** GPU acceleration, streaming STT
- **Trade-offs:** Accuracy vs speed in model selection

## Trade-offs

### Technical Decisions
- **Local STT vs API:** Chose local Faster-Whisper for privacy and cost control
- **HTTP vs WebSockets:** HTTP for simplicity; WebSockets planned for streaming
- **In-memory vs Redis:** Migrated to Redis for persistence across restarts
- **Tiny vs Large Models:** Tiny model for speed over accuracy

### Architecture Trade-offs
- **Simplicity vs Features:** Focused on core appointment booking
- **Performance vs Resources:** Optimized for CPU-only deployment
- **Security vs Convenience:** Full CORS for development vs restricted for production

## Future Improvements

### Performance
- **GPU Acceleration:** CUDA support for Whisper inference
- **Streaming STT:** Real-time transcription with partial results
- **Model Optimization:** Larger models with better accuracy
- **Caching:** Redis-based response caching for common queries

### Architecture
- **WebSockets:** Real-time bidirectional communication
- **Microservices:** Separate STT/TTS services
- **Load Balancing:** Horizontal scaling for high availability
- **Containerization:** Docker deployment with orchestration

### Features
- **Multi-user Support:** User authentication and isolation
- **Calendar Integration:** Google Calendar/Outlook sync
- **Advanced NLU:** Intent classification with confidence scores
- **Voice Biometrics:** Speaker identification for personalization

## Setup Instructions

### Prerequisites
- Python 3.11+
- Node.js 18+
- Redis server
- Git

### Backend Setup
```bash
# Clone repository
git clone <repository-url>
cd voice-ai/voice-ai-agent

# Install dependencies
pip install -r requirements.txt

# Start Redis (Docker)
docker run -d -p 6379:6379 redis:latest

# Start backend server
uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Setup
```bash
# Navigate to frontend
cd ../Frontend

# Install dependencies
npm i

# Start development server
npm run dev
```

### Redis Configuration
```bash
# Using Docker (recommended)
docker run -d -p 6379:6379 --name voice-ai-redis redis:latest

# Or install locally
# Ubuntu/Debian: sudo apt-get install redis-server
# macOS: brew install redis
# Windows: Use WSL or Docker
```

## Demo Flow

### Basic Usage
1. **Start Application:** Launch both frontend and backend servers
2. **Open Browser:** Navigate to `http://localhost:5173`
3. **Grant Permissions:** Allow microphone access when prompted
4. **Book Appointment:** Click "Start Recording" and speak
   - *"Book appointment tomorrow at 10am"*
5. **Receive Confirmation:** AI responds with voice confirmation
6. **Reschedule:** *"Change appointment to 2pm"*
7. **Cancel:** *"Cancel my appointment"*

### Advanced Interactions
- **Multilingual:** Try booking in Hindi or Tamil
- **Partial Information:** *"Book appointment"* (AI asks for missing details)
- **Context Memory:** *"Move it to tomorrow"* (uses previous context)
- **Outbound Calls:** Test reminder system via API

## Known Limitations

### Performance
- **Latency > 450ms:** Current average ~1900ms due to STT processing
- **CPU-bound:** No GPU acceleration currently implemented
- **Single-threaded:** STT processing blocks main thread

### Architecture
- **No WebSocket Streaming:** Real-time features limited by HTTP polling
- **Single User:** No user authentication or multi-user isolation
- **Local Deployment:** Not optimized for cloud deployment

### Features
- **Limited Languages:** Only English, Hindi, Tamil supported
- **Basic NLU:** Rule-based intent detection (no ML classification)
- **No Calendar Sync:** Standalone appointment system

### Dependencies
- **Redis Required:** Memory persistence needs Redis server
- **Model Downloads:** Initial Whisper model download on first run
- **Audio Quality:** Dependent on microphone input quality

---

## Architecture Philosophy

This system demonstrates production-ready voice AI development with careful attention to:
- **Performance optimization** through model selection and efficient processing
- **Scalable architecture** with modular components and clear separation of concerns  
- **User experience** with real-time feedback and error handling
- **Engineering trade-offs** balancing speed, accuracy, and resource usage

The codebase serves as a reference implementation for voice AI systems in clinical and professional environments where privacy, reliability, and maintainability are paramount.
