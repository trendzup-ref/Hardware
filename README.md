# Hardware

A React + Vite PC components storefront with an Express authentication API.

## Run locally

Use Node.js 22.5 or later. In one terminal, install dependencies and start the API:

```sh
cd server
npm install
test -f .env || cp .env.example .env
npm start
```

In `server/.env`, set `JWT_SECRET` to a random value of at least 32 characters. Set `MONGODB_URI` to a reachable MongoDB connection string if MongoDB is available. In development, the API falls back to the ignored SQLite database at `server/data/hardware.sqlite` when MongoDB is unavailable.

In a second terminal, start the frontend:

```sh
cd ..
npm install
npm run dev
```

Open the Vite URL (usually `http://localhost:5173`). Development API requests use Vite's `/api` proxy to `http://localhost:5000`; the placeholder URL in the root `.env` is ignored in development.

## Build and preview

```sh
npm run build
npm run preview
```

Vite writes the static site to `dist/`. `public/_redirects` supplies the Render Static Site rewrite needed for React Router deep links and refreshes.

## Deploy to Render

Create two services from the same GitHub repository.

### Frontend: Static Site

- Root Directory: leave blank
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`
- Environment Variable: `VITE_API_URL=https://YOUR-BACKEND-URL.onrender.com`

Set `VITE_API_URL` in the Render dashboard before building. Vite embeds it into the static bundle, so changing it requires a redeploy.

### Backend: Web Service

- Root Directory: `server`
- Build Command: `npm install`
- Start Command: `npm start`
- Environment Variables:
  - `NODE_ENV=production`
  - `MONGODB_URI` — production MongoDB connection string
  - `MONGODB_DB=hardware_product` (optional; this is the default)
  - `JWT_SECRET` — unique random secret, at least 32 characters
  - `JWT_EXPIRE=30d` (optional; this is the default)
  - `CLIENT_URL=https://YOUR-FRONTEND-URL.onrender.com`
  - `PORT` is supplied by Render; do not set it manually unless required

The backend listens on `0.0.0.0` and uses Render's `PORT`. `CLIENT_URL` may contain multiple comma-separated frontend origins. The API allows the local Vite origins in development and the configured client origin in production.

After both services exist, set the frontend's `VITE_API_URL` to the backend's public URL and the backend's `CLIENT_URL` to the frontend's public URL, then redeploy both services.

## Production environment variables

| Service | Variable | Required | Notes |
| --- | --- | --- | --- |
| Static Site | `VITE_API_URL` | Yes | Public API origin only, e.g. `https://hardware-api.onrender.com`; never put secrets here. |
| Web Service | `NODE_ENV` | Yes | Set to `production`. |
| Web Service | `MONGODB_URI` | Yes | Production MongoDB connection URI; production startup fails rather than falling back to SQLite. |
| Web Service | `JWT_SECRET` | Yes | Private random secret of at least 32 characters. |
| Web Service | `CLIENT_URL` | Yes | Frontend origin; comma-separated origins are supported. |
| Web Service | `MONGODB_DB` | No | Defaults to `hardware_product`. |
| Web Service | `JWT_EXPIRE` | No | Defaults to `30d`. |
| Web Service | `PORT` | No | Injected by Render. |

Keep actual `.env` files out of GitHub. Commit only `.env.example` files with placeholders. The backend currently implements authentication routes only; product CRUD and image-upload APIs are not present. Existing backend `server/public/` files are served statically. The storefront's product and build imagery currently uses remote Unsplash URLs, so there is no uploaded-image storage to migrate; if uploads are added later, use persistent object storage such as Cloudinary rather than Render's ephemeral filesystem.

## GitHub push

Review the staged changes and confirm no `.env` files or credentials are included before pushing:

```sh
git status --short
git add .gitignore .env.example public/_redirects README.md vite.config.js src/context/AuthContext.jsx server/index.js server/package.json server/.env.example
git diff --cached --check
git commit -m "Prepare Hardware app for Render deployment"
git push origin main
```

## Deployment checklist

- [ ] Both Render services are connected to the intended GitHub repository and branch.
- [ ] Static Site publishes `dist/` and has `VITE_API_URL` set to the backend origin.
- [ ] Web Service uses `server/`, `npm install`, and `npm start`.
- [ ] Production MongoDB is reachable from Render and its URI is set only on the backend.
- [ ] `JWT_SECRET` is private, unique, and at least 32 characters.
- [ ] `CLIENT_URL` matches the deployed frontend origin.
- [ ] `/api` responds with the API health message; account registration/sign-in/session/logout are tested.
- [ ] Refresh a nested frontend route to confirm the `/*` rewrite returns `index.html`.
- [ ] Check browser network/console for failed API requests or CORS errors.
- [ ] Confirm `.env` files are not included in the GitHub commit.
