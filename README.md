# Realtime Coaching Feed Backend

This is the backend service for the Coaching App. It is built with Node.js, Express, MongoDB, Redis, and Socket.IO to provide real-time updates for coaching feeds.

## 🎥 Video Demo

<!-- Watch the video demo below to see the application in action: -->

[![Watch the video](https://img.youtube.com/vi/YOUR_VIDEO_ID_HERE/maxresdefault.jpg)](https://youtu.be/YOUR_VIDEO_ID_HERE)

*(Replace `YOUR_VIDEO_ID_HERE` with your actual YouTube or Vimeo video ID)*

---

## 📋 Prerequisites

Before running the project, make sure you have the following installed on your system:
- **Node.js** (v16 or higher)
- **MongoDB** (Local instance or MongoDB Atlas cluster)
- **Redis** (Local instance or Redis Cloud URL)

## ⚙️ Setup and Installation

1. **Navigate to the backend directory:**
   ```bash
   cd realtime-coaching-feed-backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root of the backend directory (`realtime-coaching-feed-backend/.env`) and add the following variables:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/coaching-app # Or your MongoDB Atlas URI
   REDIS_URL=redis://localhost:6379 # Or your Redis Cloud URL
   ```

## 🚀 Running the Project

**For Development Mode (with hot-reloading):**
```bash
npm run dev
```

**For Production Mode:**
```bash
npm start
```

The server should now be running on `http://localhost:5000` (or whatever port you specified in `.env`).

## 🔌 API Endpoints & Sockets

### REST API
- `GET /feed` - Fetch all feeds (cached via Redis).
- `POST /feed` - Create a new feed (clears cache and emits real-time event). Requires JSON body: `{ "title": "...", "message": "..." }`.

### Socket.IO
- **Event:** `new-feed` - Fired whenever a new feed is successfully created. Listen to this event on the frontend to update the UI without refreshing.
