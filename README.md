# MERN AI Flow App

## About the Project

This is a simple MERN stack application built as part of a developer task.

The idea is straightforward:

* A user types a prompt
* Clicks a button to send it to an AI model
* The response is shown in another box
* The data can also be saved to the database

Instead of a normal UI, I used a flow-style layout where the input and output are shown as connected nodes.

---

## Tech Used

* React (Vite) for frontend
* React Flow for UI visualization
* Node.js and Express for backend
* MongoDB for storing data
* OpenRouter API for AI responses

---

## How it Works

1. User types something in the input node
2. Clicks **Run Flow**
3. Frontend sends request to backend
4. Backend calls AI API and returns response
5. Response is displayed in the result node
6. User can click **Save** to store it in MongoDB

---

## Project Structure


mern-task/
├── Backend/
├── Frontend/

Backend contains API logic and database
Frontend contains React app

---

## Run Locally

### Backend

cd Backend
npm install

Create .env  file:

PORT=5000
MONGO_URI=your_mongo_url
OPENROUTER_API_KEY=your_key

Run:
npm run dev


### Frontend

cd frontend
npm install
npm run dev


## Deployment

* Backend deployed on Render
* Frontend deployed on Vercel

---

## API Endpoints

### Ask AI

POST /api/ask-ai

### Save Data

POST /api/save
---

## Live Links

Frontend:https://mern-task-git-master-anoops-2035s-projects.vercel.app/
Backend: https://mern-task-vcax.onrender.com

---

## Demo

The app allows:

* Sending prompt to AI
* Viewing response
* Saving data
* Checking saved data in MongoDB

---

## Notes

* API key is handled securely in backend
* No complex logic used, kept it simple
* Focus was on connecting frontend, backend, and API correctly

---

## Author

Anoop
