# Simple Blogging Platform (Minimal Full-stack Example)

This is a minimal full-stack blogging platform example (Node.js + Express + MongoDB + vanilla JS frontend).
It is intended as a starter template you can run locally and extend.

## Structure
- server.js                - Express server and API
- package.json             - npm metadata
- models/Post.js           - Mongoose model for a blog post
- routes/posts.js          - API routes (CRUD)
- public/index.html        - Frontend single page
- public/app.js            - Frontend JS (fetch to API)
- public/style.css         - basic styles
- .env.example             - example environment variables

## Quick start
1. Install dependencies:
   ```
   npm install
   ```
2. Create a `.env` file (see `.env.example`) and set `MONGO_URI`.
3. Start server:
   ```
   npm start
   ```
4. Open `http://localhost:3000` in your browser.

## Notes
- This example uses MongoDB via mongoose. You can use MongoDB Atlas or a local MongoDB instance.
- For production, add validation, authentication, input sanitization, and error handling.
