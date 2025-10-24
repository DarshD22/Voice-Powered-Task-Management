# 🗣️ Voice Tasks — Speak Your Day into a Smart To-Do Dashboard

An interactive full-stack web app where users can **speak their daily plans**, and the system automatically:

- 🎙️ Transcribes their voice input (via Whisper or any STT API)
- 🤖 Parses the text using an LLM (OpenAI) to extract structured tasks
- 🗂️ Categorizes each task (Work, Personal, Health, Errands)
- 📅 Assigns due dates (from spoken phrases or defaults to today)
- ⚡ Lets users set **impact (Low/Medium/High)** and **priority (P1–P3)**
- 🧩 Displays tasks on a **drag-and-drop Trello-style dashboard**
- ✅ Includes quick actions for completing and viewing tasks

Built with **React + Vite**, **Node + Express**, **Neon PostgreSQL**, and **Prisma ORM**.

---

## 🚀 Tech Stack

**Frontend**
- React (Vite)
- Zustand (state)
- @hello-pangea/dnd or dnd-kit (drag & drop)
- Tailwind CSS (styling)

**Backend**
- Node.js + Express
- Prisma ORM
- Neon PostgreSQL (serverless DB)
- OpenAI API (LLM + gemini-2.5-flash integration)
- Multer (audio uploads)

---

## 🧩 Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) ≥ 18
- [npm](https://www.npmjs.com/) or [pnpm](https://pnpm.io/)
- A [Neon](https://neon.tech/) PostgreSQL database (free tier is fine)
- (Optional) An [OpenAI API key](https://platform.openai.com/account/api-keys) for LLM & Whisper

---

## ⚙️ 1. Clone the Repository

```bash
git clone https://github.com/DarshD22/Voice-Powered-Task-Management.git
cd Voice-Powered-Task-Management
````

## ⚙️ 2. Backend Setup

Go into the backend directory:

```bash
cd backend
npm install
```

### 🧾 Environment Variables

Create a `.env` file inside `/backend`:

```
PORT=5000
DATABASE_URL="postgresql://<username>:<password>@<your-neon-host>/<database>?sslmode=require"
GEMINI_KEY="your-gemini-key"
```

*(The `DATABASE_URL` comes from your Neon project dashboard.)*

---

### 🧱 Prisma Setup

Initialize the database:

```bash
npx prisma init
```

Generate your schema:

```bash
npx prisma generate
```
Push the schema:

```bash
npx prisma db push
```

---

### ▶️ Start the Backend Server

```bash
npm run dev
```

The backend should now be running at:

```
http://localhost:5000
```

---

## 🎨 3. Frontend Setup

Now go to the frontend folder:

```bash
cd ../frontend
npm install
```

### 🌐 Environment Variables

Create a `.env` file inside `/frontend`:

```
VITE_API_URL="http://localhost:5000"
```

This is how the frontend knows where to reach the backend API.

---

### ▶️ Start the Frontend (Vite)

```bash
npm run dev
```

The app should open automatically at:

```
http://localhost:5173
```

---

## 🧠 4. How It Works (Quick Overview)

1. **Record Audio:**
   The frontend uses the browser microphone API and sends audio to the backend.

2. **Transcribe (STT):**
   Backend sends audio to gemini-2.5-flash (or any Speech-to-Text API) and gets raw text.

3. **Parse Tasks (LLM):**
   The text is passed to an prompt that extracts structured task info (title, category, due date, etc.).

4. **Save to DB:**
   The structured tasks are saved in Neon PostgreSQL via Prisma.

5. **Display Dashboard:**
   The frontend shows categorized tasks in a draggable board UI with quick actions.

---

## 🧰 5. API Endpoints (Example)

| Method   | Endpoint           | Description                           |
| -------- | ------------------ | ------------------------------------- |
| `POST`   | `/api/transcribe`  | Upload audio → get transcribed text   |
| `POST`   | `/api/tasks/parse` | Parse text via LLM → structured tasks |
| `GET`    | `/api/tasks`       | Get all tasks                         |
| `POST`   | `/api/tasks`       | Create new task                       |
| `PATCH`  | `/api/tasks/:id`   | Update task (e.g., mark complete)     |
| `DELETE` | `/api/tasks/:id`   | Delete a task                         |

---

## 🧱 6. Database Schema (Simplified)

| Field       | Type                 | Notes                              |
| ----------- | -------------------- | ---------------------------------- |
| id          | Int (auto-increment) | Primary key                        |
| title       | String               | Task title                         |
| description | String               | Optional                           |
| category    | String               | Work / Personal / Health / Errands |
| dueDate     | DateTime             | Defaults to today                  |
| impact      | String               | Low / Medium / High                |
| priority    | String               | P1–P3                              |
| status      | String               | pending / completed                |
| position    | Int                  | For ordering tasks in column       |
| rawText     | String               | Original extracted text            |
| sourceAudio | String               | URL or filename                    |
| createdAt   | DateTime             | Default now()                      |
| updatedAt   | DateTime             | Auto updated                       |
| completedAt | DateTime             | Nullable                           |

---


