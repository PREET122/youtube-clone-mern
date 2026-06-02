# YouTube Clone MERN Capstone

This is a simple YouTube clone made with MongoDB, Express, React, and Node.js.

## Features

- Register and login with JWT authentication
- Home page with header, sidebar, filters, search, and video cards
- Video player page with likes, dislikes, and comments
- Channel page where a logged-in user can create, edit, and delete videos
- MongoDB models for users, videos, channels, and comments
- Responsive layout for desktop, tablet, and mobile

## Setup

1. Install dependencies:

```bash
npm run install-all
```

2. Create `server/.env` from `server/.env.example`.

3. Seed the database:

```bash
npm run seed
```

4. Start the project:

```bash
npm run dev
```

The frontend runs on `http://localhost:5173` and the backend runs on `http://localhost:5000`.
