TaskFlow – Smart Task Management System

A full-stack task management application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js). TaskFlow helps users organize, track, and manage daily tasks through a clean and responsive dashboard.

Features

- Create, view, update, and delete tasks (CRUD).
- Search tasks by title.
- Filter tasks by status and priority.
- Set task descriptions and due dates.
- Track total, completed, pending, and in-progress tasks.
- Frontend and backend validation.
- Error handling for invalid requests and missing tasks.
- Responsive dashboard interface.

Technology Stack

Frontend
- React.js
- Vite
- JavaScript
- CSS
- Axios
- Lucide React

Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

Tools
- Visual Studio Code
- Git and GitHub
- Postman
- ESLint

Project Structure

```text
taskflow/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
└── .gitignore
```

Installation and Setup

 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd TaskFlow-Smart-Task-Management
```

2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the application at:

http://localhost:5173

API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | Retrieve all tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

Testing

The following scenarios were manually tested:

- Creating, editing, and deleting tasks.
- Searching tasks by title.
- Filtering by status and priority.
- Rejecting empty task titles.
- Enforcing the 100-character title limit.
- Rejecting invalid priority and status values.
- Handling update and delete requests for non-existent tasks.
- Frontend linting using ESLint.

Code0 Development Activities

Document 3–5 actual Code0-assisted development activities here, including the task performed and how the result was independently verified.

Author

Alapati Sruthi

GitHub: https://github.com/SruthiAlapati
