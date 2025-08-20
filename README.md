## Setup & Installation

### Backend
```bash
cd backend
npm install
nodemon index.js

Runs on http://localhost:4000

### Frontend
```bash
cd frontend
npm install
npm start
Runs on http://localhost:3000

Make sure the backend is running before starting the frontend.

###API Endpoints
GET /api/tasks
Returns all tasks.

POST /api/tasks
Creates a new task.
Body JSON:

PUT /api/tasks/:id
Updates a task by ID.

DELETE /api/tasks/:id
Deletes a task by ID.

PATCH /api/tasks/:id/toggle
Toggles task completion status.

Design Desicions made:

Simple Navigation: Used arrow buttons and dots instead of complex swipe gestures for better reliability

Time Spent:

Backend API: 40 minutes

Frontend Core Features: 100 minutes

Styling & Polish: 50 minutes

Testing & Debugging: 30 minutes
