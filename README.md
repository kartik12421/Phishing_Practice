# snapchat_clone

A Snapchat login page clone (React + Vite) with an Express/MongoDB backend.
Submitting a username and password stores it in MongoDB and redirects to a dummy
product page showing a frock and stockings.

## Setup

1. **Add your MongoDB Atlas link** — open `.env` and replace the placeholder:

   ```
   MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/snapchat_clone?retryWrites=true&w=majority
   ```

   > In Atlas, add your IP to the allowlist (or use `0.0.0.0/0` for local testing)
   > and make sure the database user has read/write access.

2. **Install dependencies** (if not already installed):

   ```bash
   npm install
   ```

3. **Run the backend** (terminal 1) — saves credentials to MongoDB:

   ```bash
   npm run server
   ```

4. **Run the frontend** (terminal 2):

   ```bash
   npm run dev
   ```

5. Open the URL Vite prints (usually http://localhost:5173), enter a username,
   click **Next**, enter a password, then click **Log In**. The credentials are
   saved to the `credentials` collection in MongoDB and you are redirected to
   the frock & stockings product page.

## API

| Method | Route          | Body                          | Description                       |
| ------ | -------------- | ----------------------------- | --------------------------------- |
| POST   | `/api/login`   | `{ username, password }`      | Stores credentials in MongoDB     |
| GET    | `/api/health`  | —                             | `{ mongoConnected: true/false }`  |

## Notes

- The Express server runs on port `3000` (see `.env`); Vite proxies `/api` calls
  to it automatically (see `vite.config.js`).
- Passwords are stored in **plain text** for this demo — real applications must
  hash them (e.g. bcrypt) and never log them.
- This project is for learning/UI-clone purposes only; do not use it to
  impersonate Snapchat or collect real credentials.
