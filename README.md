# 📝 TODO App

A full-stack **TODO application** built with the **MERN stack** (MongoDB, Express.js, React, Node.js). It lets users add, complete, and delete tasks with due dates, and keeps completed tasks separated from pending ones.

🔗 Repo: [github.com/keshav2540/to-do-App](https://github.com/keshav2540/to-do-App)

---

## 📸 Preview

**App UI**
![TODO App Screenshot](https://github.com/user-attachments/assets/98359a15-5d00-43d6-b925-7dc1dc8e126f)

**MongoDB Atlas Data**
![MongoDB Compass Screenshot](https://github.com/user-attachments/assets/c114a740-6262-47db-bf13-048501a9b47c)

The app shows a clean two-section UI:
- **Tasks to Do** — pending tasks with an "Add Todo" input and a date picker
- **Completed Tasks** — checked-off tasks shown with strikethrough

Each task can be marked complete via checkbox or removed with the **Delete** button.

---

## 🚀 Tech Stack

**Frontend**
- React (Vite)
- Tailwind CSS
- Axios (for API calls via `itemsService.js`)

**Backend**
- Node.js + Express.js
- MongoDB + Mongoose (hosted on MongoDB Atlas)
- dotenv for environment configuration
- nodemon for development

---

## 📂 Project Structure

```
to-do-App/
├── todo-backend/
│   ├── controllers/       # Route handlers / business logic
│   ├── models/             # Mongoose schemas (Todo model)
│   ├── routes/              # API route definitions
│   ├── utils/                # Helper functions
│   ├── public/               # Static assets served by Express
│   ├── app.js                 # Express app entry point
│   ├── nodemon.json
│   ├── .env                    # Backend environment variables (not committed)
│   ├── .gitignore
│   └── package.json
│
└── todo-frontend/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   ├── services/
    │   │   └── itemsService.js   # API calls to backend
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    ├── public/
    ├── .env                       # Frontend environment variables (not committed)
    └── package.json
```

---

## 🧩 Data Model

Each todo item stored in MongoDB looks like this:

```json
{
  "_id": "ObjectId",
  "task": "Push Airbnb clone to GitHub",
  "date": "2026-08-27T00:00:00.000+00:00",
  "completed": false,
  "createdAt": "2026-08-05T06:08:35.943+00:00",
  "updatedAt": "2026-08-05T06:08:35.943+00:00"
}
```

| Field       | Type     | Description                          |
|-------------|----------|---------------------------------------|
| `task`      | String   | Description of the todo item          |
| `date`      | Date     | Due date selected by the user         |
| `completed` | Boolean  | Whether the task is done              |
| `createdAt` | Date     | Auto-generated timestamp              |
| `updatedAt` | Date     | Auto-generated timestamp              |

---

## ⚙️ Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm
- A MongoDB Atlas cluster (or local MongoDB instance)

### 1. Clone the repository
```bash
git clone https://github.com/keshav2540/to-do-App.git
cd to-do-App
```

### 2. Backend Setup
```bash
cd todo-backend
npm install
```

Create a `.env` file inside `todo-backend/` with:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Run the backend:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd ../todo-frontend
npm install
```

Create a `.env` file inside `todo-frontend/` with:
```env
VITE_BACKEND_PORT=5000
```

Run the frontend:
```bash
npm run dev
```

The app will be available at `http://localhost:5173/`.

---

## 🔌 API Endpoints (Backend)

| Method | Endpoint          | Description             |
|--------|--------------------|--------------------------|
| GET    | `/api/todos`       | Fetch all todo items     |
| POST   | `/api/todos`       | Create a new todo item   |
| PUT    | `/api/todos/:id`   | Update / toggle a todo   |
| DELETE | `/api/todos/:id`   | Delete a todo item       |

> ⚠️ Adjust these to match your actual route file — update this table if your route names/paths differ.

---

## ✨ Features

- ➕ Add new tasks with a due date
- ✅ Mark tasks as complete / incomplete
- 🗑️ Delete tasks
- 📅 Separate views for pending and completed tasks
- 🔄 Persisted in MongoDB Atlas (data survives refresh/restart)

---

## 🛣️ Roadmap / Ideas

- [ ] Add edit-task functionality
- [ ] Add task filtering (by date / status)
- [ ] Deploy backend (Render) + frontend (Vercel)
- [ ] Add authentication (per-user todos)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 Author

**Keshav**
GitHub: [@keshav2540](https://github.com/keshav2540)
