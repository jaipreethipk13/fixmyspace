# Smart Maintenance Reporting and Management System (FixMySpace)

Full-stack campus / facility maintenance app: residents report issues, admins assign work, workers update status.

## Localhost

| App | URL |
|-----|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:8080/api |

## Requirements

- Java 11+
- Maven
- Node.js 18+

## Run locally

**Backend**

```bash
cd backend
mvn spring-boot:run
```

**Frontend** (new terminal)

```bash
cd frontend
copy .env.example .env
npm install
npm run dev
```

Open http://localhost:5173

The API uses an embedded H2 file database (`backend/data/`). No MySQL install is required.

## Demo accounts

Seeded on first backend start:

| Role | Email | Password |
|------|--------|----------|
| Admin | `admin@fixmyspace.com` | `admin123` |
| Resident | `user@fixmyspace.com` | `user123` |
| Worker | `worker@fixmyspace.com` | `worker123` |

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: FixMySpace full-stack app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```
