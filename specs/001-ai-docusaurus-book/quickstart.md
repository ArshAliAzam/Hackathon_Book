# Quickstart: AI/Spec-Driven Docusaurus Book

## Prerequisites

- Node.js (v18 or higher)
- Python (v3.9 or higher)
- Docker and Docker Compose
- Access to Gemini API

## 1. Clone the repository

```bash
git clone <repository-url>
cd <repository-name>
```

## 2. Set up the backend

### a. Create a virtual environment

```bash
python -m venv venv
source venv/bin/activate  # On Windows, use `venv\Scripts\activate`
```

### b. Install dependencies

```bash
pip install -r requirements.txt
```

### c. Set up environment variables

Create a `.env` file in the `backend` directory and add the following:

```
GEMINI_API_KEY=your-gemini-api-key
DATABASE_URL=postgresql://user:password@localhost:5432/book
BETTER_AUTH_API_KEY=your-better-auth-api-key
```

### d. Run the database

```bash
docker-compose up -d db
```

### e. Run database migrations

```bash
alembic upgrade head
```

### f. Start the backend server

```bash
uvicorn main:app --reload
```

## 3. Set up the frontend

### a. Install dependencies

```bash
cd frontend
npm install
```

### b. Start the frontend development server

```bash
npm start
```

The Docusaurus site will be available at http://localhost:3000.

## 4. Running the full system

To run the full system, including the AI subagents, you will need to start the subagent services as well.

```bash
# In separate terminals
python -m subagents.writing_agent
python -m subagents.editing_agent
python -m subagents.translation_agent
python -m subagents.personalization_agent
python -m subagents.docusaurus_content_agent
```
