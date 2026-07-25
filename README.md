# TeluguBridge 🌉

**The Ultimate AI-Powered Communication Platform for Telugu Speakers**

TeluguBridge is a production-ready AI-powered web application designed to help Telugu speakers communicate digitally. It offers a comprehensive suite of tools.

## 🚀 Features
1. **Telugu ↔ English Translation**: Auto-detects the source language and provides accurate translations.
2. **Telugu Transliteration**: Converts English-typed Telugu (Manglish/Telugish) into precise Telugu script.
3. **Voice-to-Text**: Speak in Telugu using the Web Speech API and get instant English translations.
4. **Grammar Correction**: Fix grammatical errors in both Telugu and English texts with AI explanations.
5. **Caption Generator**: Generate creative social media captions in Telugu for any topic.
6. **Daily Word**: Learn a new Telugu word every day.
7. **History Dashboard**: Keeps track of your last 20 conversions with SQLite integration and Search capabilities.

## 🛠️ Technology Stack
- **Frontend**: React.js, Vite, Tailwind CSS, Framer Motion, Axios, React Router, Web Speech API.
- **Backend**: Python FastAPI, Uvicorn, Pydantic, SQLAlchemy.
- **Database**: SQLite (Local history storage).
- **AI Integration**: Google Generative AI (Gemini).

## 📂 Project Structure
```text
TeluguBridge/
├── frontend/             # React Frontend
│   ├── src/
│   │   ├── components/   # Sidebar, Forms, History, Voice, etc.
│   │   ├── pages/        # Landing & Dashboard pages
│   │   ├── services/     # API integration
│   │   ├── App.jsx       # Main App component
│   │   └── main.jsx      # Entry point
│   ├── tailwind.config.js
│   └── package.json
└── backend/              # FastAPI Backend
    ├── app/
    │   ├── database/     # SQLite DB setup & SQLAlchemy models
    │   ├── models/       # Pydantic schemas
    │   ├── routes/       # API endpoints (/translate, /voice, etc.)
    │   ├── services/     # Google GenAI logic
    │   └── main.py       # FastAPI application
    ├── run.py            # Development server script
    └── requirements.txt  # Python dependencies
```

## ⚙️ Installation Guide

### Prerequisites
- Node.js (v18+)
- Python (3.9+)
- Google Gemini API Key

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Set your API Key:
   Create a `.env` file in the `backend` folder and add:
   ```env
   GEMINI_API_KEY=your_google_gemini_api_key
   ```
5. Run the server (will automatically create SQLite DB):
   ```bash
   python run.py
   ```
   The backend will run at `http://localhost:8000`.

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set Environment Variable (Optional if backend is not on port 8000):
   Create a `.env` file in the `frontend` folder and add:
   ```env
   VITE_API_URL=http://localhost:8000
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`.

## 🌐 Deployment Instructions

The application is fully containerized and deployment-ready using Docker and Docker Compose. This allows you to run both the frontend and backend in a unified, isolated environment.

### Using Docker Compose (Recommended)

1. **Install Docker and Docker Compose** on your deployment server.
2. **Clone the repository** to your server.
3. **Set your API Key**:
   Create a `.env` file in the root directory and add:
   ```env
   GEMINI_API_KEY=your_google_gemini_api_key
   ```
4. **Build and Run the Containers**:
   ```bash
   docker-compose up -d --build
   ```
5. **Access the Application**:
   - The frontend will be available on `http://<your-server-ip>` (Port 80) served by Nginx.
   - The backend API will be available on `http://<your-server-ip>:8000` served by Gunicorn.

*(Note: The SQLite database is mounted as a volume in `./backend/telugubridge.db` so that your history is preserved across container restarts. For high-scale production, consider switching to a PostgreSQL database).*

## 🚀 Future Scope
- **Audio Generation**: Text-to-Speech (TTS) to read out the translations.
- **Offline Mode**: Running smaller quantization models directly in the browser using WebAssembly.
- **Browser Extension**: Translate text directly on any webpage.
```
