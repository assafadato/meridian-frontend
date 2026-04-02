# Meridian — Frontend

> React + TypeScript UI for the [Meridian Student Management Platform](https://github.com/assafadato/meridian).

**Backend repo:** [assafadato/meridian-backend](https://github.com/assafadato/meridian-backend)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 · TypeScript · Vite |
| UI Library | Material-UI (MUI) v6 |
| Routing | React Router DOM |
| Forms | React Hook Form · Zod |
| HTTP | Axios |
| Auth | JWT stored in memory via `AuthContext` |

---

## Prerequisites

- **Node.js 18+** and npm
- A running instance of the [Meridian backend](https://github.com/assafadato/meridian-backend)

---

## Getting Started

### 1 — Install dependencies

```bash
npm install
```

### 2 — Configure the API URL

```bash
cp .env.example .env
```

Edit `.env` if your backend runs on a different host or port:

```
VITE_API_URL=http://localhost:8080
```

### 3 — Start the dev server

```bash
npm run dev
```

App available at **http://localhost:3000**

### Build for production

```bash
npm run build
```

Output goes to `dist/`. Serve with any static host (Vercel, Netlify, Nginx, etc.).

---

## Role-based Portals

| Role | Portal highlights |
|---|---|
| **Admin** | Manage users (students, teachers, admins), courses, grades, attendance |
| **Teacher** | View enrolled students, add grades & attendance, handle messages and grade inquiries |
| **Student** | Enrol in courses, view grades, view attendance, message teachers |

All roles can update their profile and upload a photo (≤ 500 KB).

---

## Project Structure

```
meridian-frontend/
├── index.html
├── vite.config.ts
├── src/
│   ├── api/              # Axios API clients (students, grades, messages…)
│   ├── components/       # Navbar, MeridianLogo
│   ├── context/          # AuthContext, NotificationContext
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── Profile.tsx
│   │   ├── Users.tsx     # Admin unified users page
│   │   ├── student/      # StudentDashboard, Courses, Grades, Attendance, TeachersList
│   │   └── teacher/      # TeacherDashboard, Courses, Grades, Attendance, Students, Inquiries
│   └── types/            # Shared TypeScript interfaces
└── public/
    └── favicon.svg
```

---

## Notifications

The app tracks unread messages, new grade inquiries, and new grades using a combination of backend polling (every 30 s) and `localStorage` for per-item dismissal state. Red/blue dots appear on navbar tabs and individual cards, and clear on interaction.

---

## License

MIT
