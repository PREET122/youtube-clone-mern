# YouTube Clone MERN Capstone

This is a YouTube clone capstone project made with the MERN stack: MongoDB, Express, React, and Node.js. It has the main assignment features like authentication, video listing, search, filters, a video watch page, comments, and a channel page for managing videos.

## Main Features

- Register and login with username, email, password, and JWT.
- Home page with YouTube style header, hamburger sidebar, search bar, filter buttons, and video cards.
- Search videos by title.
- Filter videos by category.
- Watch page with video player, title, description, channel name, likes, dislikes, and comments.
- Comment create, read, update, and delete from the watch page.
- Channel page that lets a logged-in user create a channel.
- Video create, read, update, and delete from the channel page.
- MongoDB collections for users, channels, videos, and comments.
- Responsive layout for mobile, tablet, and desktop.

## Tech Stack

- Frontend: React, Vite, React Router, Axios
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Authentication: JWT and bcrypt
- Version control: Git

## Folder Structure

```text
youtube-clone-mern/
  client/        React frontend
  server/        Express backend
  README.md
  package.json
```

## Setup

Install all dependencies:

```bash
npm run install-all
```

Create a backend environment file:

```bash
copy server\.env.example server\.env
```

Example `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/youtube_clone_capstone
JWT_SECRET=change_this_secret
CLIENT_URL=http://localhost:5173
```

Seed the database:

```bash
npm run seed
```

Start frontend and backend together:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Backend URL:

```text
http://localhost:5000
```

## Seed Login

After running the seed script, use:

```text
Email: john@example.com
Password: password123
```

## API Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/videos`
- `GET /api/videos/:id`
- `POST /api/videos`
- `PUT /api/videos/:id`
- `DELETE /api/videos/:id`
- `POST /api/videos/:id/react`
- `GET /api/comments/:videoId`
- `POST /api/comments/:videoId`
- `PUT /api/comments/:commentId`
- `DELETE /api/comments/:commentId`
- `POST /api/channels`
- `GET /api/channels/mine`
- `GET /api/channels/:id`

## Notes

- Do not upload `node_modules`.
- The project uses Vite instead of Create React App.
- If using local MongoDB, run MongoDB before seeding or starting the backend.
- For the demo video, show register/login, homepage search/filter, watch page comments, likes/dislikes, and channel video CRUD.
