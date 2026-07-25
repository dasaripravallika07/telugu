# TeluguBridge - System Architecture

```mermaid
graph TD
    %% Define Styles
    classDef frontend fill:#3178c6,stroke:#fff,stroke-width:2px,color:#fff;
    classDef backend fill:#059669,stroke:#fff,stroke-width:2px,color:#fff;
    classDef external fill:#ea580c,stroke:#fff,stroke-width:2px,color:#fff;
    classDef storage fill:#64748b,stroke:#fff,stroke-width:2px,color:#fff;

    %% Nodes
    User([User Device<br>Mobile/Desktop])
    
    subgraph Frontend [Frontend (React + Vite + Tailwind)]
        UI[User Interface<br>Pages & Sidebar]
        SpeechAPI[Browser Web Speech API]
        APIClient[Axios API Client]
    end
    
    subgraph Backend [Backend (Python FastAPI)]
        Router[API Router<br>/translate, /voice, etc.]
        Pydantic[Data Validation<br>Pydantic Schemas]
        AIService[AI Service Layer]
        ORM[SQLAlchemy ORM]
    end
    
    LLM[Google Generative AI<br>Gemini API]:::external
    SQLite[(SQLite Database)]:::storage

    %% Connections
    User <-->|HTTP/HTTPS/Audio| UI:::frontend
    UI --> SpeechAPI:::frontend
    SpeechAPI --> UI
    UI --> APIClient:::frontend
    
    APIClient <-->|REST API JSON| Router:::backend
    Router --> Pydantic:::backend
    Pydantic --> AIService:::backend
    Pydantic --> ORM:::backend
    
    ORM <-->|Read/Write History| SQLite
    
    AIService <-->|API Request| LLM
```

## Architecture Flow Description
1. **User Interaction & Speech**: The user accesses the responsive React interface. For Voice-to-Text, it utilizes the native Browser Web Speech API to capture audio and convert it to text.
2. **API Request**: The Axios API client sends a POST request with JSON payload to the FastAPI backend.
3. **Database Logging**: FastAPI uses SQLAlchemy ORM to log the activity into the SQLite Database (saving the last 20 queries).
4. **AI Processing**: The API Router passes the text to the AI Service layer, which communicates with Google Generative AI (Gemini).
5. **Response**: The AI model returns the requested data (translation, caption, grammar correction), which flows back to the frontend.
