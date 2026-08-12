# Food Strava

A web-first social recipe platform skeleton with a separate backend API and future mobile expansion.

## Structure

- `apps/api` - backend service with Express, Prisma, and SQLite for local development.
- `apps/web` - Next.js web client for recipe feed, detail, creation, and meal-plan shopping list.
- `packages/shared` - shared TypeScript types used by both backend and frontend.
- `apps/mobile` - placeholder for future Expo / React Native app.

## Getting started

1. Install dependencies from the repository root:

   ```bash
   npm install
   ```

2. Initialize the Prisma client for the API:

   ```bash
   npm --workspace apps/api run prisma:generate
   ```

3. Copy `.env.example` to `apps/api/.env` and adjust values as needed.

4. Run the API and web app:

   ```bash
   npm run dev:api
   npm run dev:web
   ```

5. Open the web app at `http://localhost:3000` and the API at `http://localhost:4000`.
## Docker

Build and run both services with Docker Compose:

```bash
docker compose up --build
```

This starts the API on `http://localhost:4000` and the web client on `http://localhost:3000`.

If you only want the API or web service, use:

```bash
docker compose up --build api
```

or

```bash
docker compose up --build web
```
