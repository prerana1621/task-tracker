# ✅ Full-Stack Task Tracker

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB)
![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)

A full-stack web application built using the MERN stack. This project was developed as a technical assignment to demonstrate proficiency in building RESTful APIs, managing complex state in React, and architecting a clean, scalable monorepo.

## 🚀 Live Demo
- **Frontend App (Vercel):** https://task-tracker-eta-five.vercel.app/
- **Backend API (Render):** https://task-tracker-backend-xtjl.onrender.com

## ✨ Features
- **CRUD Operations:** Create, read, update, and delete tasks instantly.
- **RESTful API Architecture:** Dedicated Express backend handling clean data routing.
- **Persistent Storage:** MongoDB Atlas integration for secure cloud database management.
- **Dynamic UI State:** React handles seamless frontend updates without page refreshes.
- **Modern Build Tooling:** Bootstrapped with Vite for blazing-fast performance.

## 📂 Project Structure

This project is structured as a **Monorepo**, containing both the client and server code in their respective directories.

```text
MERN-TASK-TRACKER/
├── backend/                  # Node.js & Express API
│   ├── config/
│   │   └── db.js             # MongoDB connection setup
│   ├── models/
│   │   └── Task.js           # Mongoose schema definitions
│   ├── routes/
│   │   └── taskRoutes.js     # API endpoints mapping
│   ├── .env                  # Environment variables (ignored in Git)
│   ├── .gitignore
│   ├── package.json
│   └── server.js             # API entry point
│
└── frontend/                 # React UI (Vite)
    ├── public/
    │   └── favicon.svg       # Custom app icon
    ├── src/
    │   ├── components/
    │   │   ├── TaskForm.jsx  # Input component for new tasks
    │   │   ├── TaskItem.jsx  # Individual task rendering logic
    │   │   └── TaskList.jsx  # Mapping and displaying task arrays
    │   ├── App.jsx           # Main React component
    │   ├── index.css         # Global styling and custom themes
    │   └── main.jsx          # React DOM rendering
    ├── .gitignore
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## 💻 Local Setup Instructions

To run this project locally on your machine, follow these steps:

### 1. Clone the repository

```bash
git clone https://github.com/prerana1621/task-tracker.git
cd task-tracker
```

### 2. Backend Setup

Navigate to the backend folder and install the dependencies:

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory and add your MongoDB connection string and preferred port:

```bash
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open a new terminal window, navigate to the frontend folder, and install dependencies:

```bash
cd frontend
npm install
```
*(Note: Ensure your API calls in the frontend are pointing to `http://localhost:5000` for local development).*

Start the Vite development server:

```bash
npm run dev
```

## 👨‍💻 Developed By
**Prerana Acharyya**
