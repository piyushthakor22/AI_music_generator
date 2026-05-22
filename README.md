# AI Music Studio - Complete Documentation

## Setup & Run Instructions

### Prerequisites
- Python 3.9+ (with pip)
- Node.js 18+ (with npm/yarn)
- MongoDB running locally on port 27017 or a valid MongoDB Atlas URI
- (Optional but recommended) NVIDIA GPU with CUDA for faster music generation

### 1. Environment Variables

**Backend (`backend/.env`):**
```env
MONGO_URI=mongodb://localhost:27017
JWT_SECRET_KEY=supersecretkey12345
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440
```

**Frontend (`frontend/.env.local`):**
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### 2. Running the Backend (FastAPI)

1. Open a terminal and navigate to the project root.
2. Create a virtual environment inside `backend`:
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install the dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the server from the project root:
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```
   The backend will run on `http://localhost:8000`. Swagger docs are at `http://localhost:8000/docs`.

### 3. Running the Frontend (Next.js)

1. Open a terminal and navigate to the `frontend` folder.
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000` in your browser.

### Deployment Instructions

**Frontend (Vercel):**
1. Push the code to a GitHub repository.
2. Link the repository to Vercel.
3. Set the Root Directory to `frontend`.
4. Add `NEXT_PUBLIC_API_URL` to Vercel Environment Variables pointing to your deployed backend.

**Backend (Render/Railway):**
1. Push the code to GitHub.
2. Create a new Web Service on Render/Railway.
3. Set the Root Directory to `backend`.
4. Command: `pip install -r requirements.txt` and Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Note: If deploying to a free tier, generation may be extremely slow without a GPU and memory limits might cause crashes due to the size of the Hugging Face `musicgen-small` model.
