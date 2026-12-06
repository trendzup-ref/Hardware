# Hardware

A dark, lime-accented PC components storefront with account registration and sign-in.

## Run locally

1. Use Node.js 22.5 or later.
2. Copy `server/.env.example` to `server/.env`, then set `MONGODB_URI` to your MongoDB connection string, set `MONGODB_DB` to your database name (defaults to `hardware_product`), and replace `JWT_SECRET` with a random value of at least 32 characters.
3. Install dependencies if needed:

   ```sh
   npm install
   npm --prefix server install
   ```

4. Start the frontend and API together:

   ```sh
   npm run dev:full
   ```

Open the Vite URL shown in the terminal (usually `http://localhost:5173`). Vite forwards `/api` requests to the Express API on port `5000`. In development, if MongoDB is unavailable, the API uses a persistent SQLite database at `server/data/hardware.sqlite` so you can still register and sign in locally. This local database is ignored by Git. Fix the MongoDB URI and credentials to use MongoDB; production never falls back to SQLite and will not start if MongoDB is unavailable.

## Authentication

Registration validates account details, hashes passwords with bcrypt, and saves users to MongoDB or the local development database. Sign-in sets an HTTP-only session cookie; the browser does not store the session token in local storage. The dashboard requires a valid session. Passwords must be at least eight characters.

The MongoDB connection string and JWT secret belong in the ignored `server/.env` file and must never be committed.
