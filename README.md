# 🎬 MovieVault

A community-driven movie catalog built with **React + Vite**.
Users can register, log in, browse a movie collection, add new movies, and delete the movies they own.

This project was built as university coursework. It demonstrates **Components, Routing, Forms, Hooks, and REST API** integration.

---

## Tech stack

| Layer | Tool |
|-------|------|
| Build tool | Vite |
| UI | React 19 |
| Routing | react-router-dom |
| Backend (mock) | json-server (REST API on port 3001) |
| Styling | Plain CSS (custom dark theme) |
| Auth | React Context + localStorage |

---

## Features

- **Authentication** — register and log in. Sessions persist across reloads via `localStorage`.
- **Protected routes** — only authenticated users can add movies; only owners can delete their own movies.
- **REST API** — every list/detail/create/delete operation goes through `fetch` against the json-server backend.
- **Forms with validation** — register, login, and add-movie forms validate inputs before submitting.
- **Search & filter** — the movies page supports live search by title and genre filtering.
- **Responsive design** — works on mobile and desktop.

---

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Start everything (Vite + json-server in parallel)
npm start
```

The app will open at http://localhost:5173 and the API at http://localhost:3001.

### Or run them separately

```bash
npm run server    # json-server on :3001
npm run dev       # Vite on :5173
```

### Demo account
- **Email:** demo@example.com
- **Password:** demo1234

---

## Project structure

```
src/
├── api/
│   └── client.js          # fetch wrapper (GET / POST / PUT / DELETE)
├── components/
│   ├── Navbar.jsx         # top navigation bar
│   ├── ProtectedRoute.jsx # redirects to /login when not authenticated
│   └── MovieCard.jsx      # reusable movie tile
├── context/
│   └── AuthContext.jsx    # auth state + localStorage persistence
├── hooks/
│   └── useFetch.js        # custom hook: GET data with loading/error
├── pages/
│   ├── Home.jsx
│   ├── Movies.jsx         # list with search + filter
│   ├── MovieDetail.jsx    # detail + owner-only delete
│   ├── AddMovie.jsx       # protected create form
│   ├── Login.jsx
│   ├── Register.jsx
│   └── NotFound.jsx
├── App.jsx                # routes + providers
├── main.jsx               # root render
└── index.css              # global styles + design tokens
```

---

## REST API endpoints (json-server)

| Method | Path | Used by |
|--------|------|---------|
| GET | `/movies` | Movies list |
| GET | `/movies/:id` | Movie detail |
| POST | `/movies` | Add movie form |
| DELETE | `/movies/:id` | Delete (owner only) |
| GET | `/users?email=...&password=...` | Login |
| GET | `/users?email=...` | Register (duplicate check) |
| POST | `/users` | Register |

The data lives in `db.json` at the project root.

---

## Build for production

```bash
npm run build
```

Output is in `dist/`.
