# Job Application Tracker

A full-stack web application to track job applications, interviews, deadlines, and follow-ups.

![Dashboard Mockup](./docs/job_tracker_mockup.png)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Chart.js, React Router |
| Backend | ASP.NET Core 8 Web API |
| Database | SQLite (via Entity Framework Core) |
| Styling | CSS Custom Properties, Mobile-first |

## Features

- Dashboard with stat cards and data visualization
- Add/edit/delete job applications
- Status tracking (Applied, Interview, Offer, Rejected, Saved)
- Filter by status
- Follow-up reminders with urgency indicators
- Responsive dark-mode UI

## Project Structure

```
job-tracker/
├── frontend/          # React + Vite app
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   ├── package.json
│   └── vite.config.js
├── backend/           # ASP.NET Core Web API
│   ├── Controllers/
│   ├── Models/
│   ├── Data/
│   ├── DTOs/
│   └── Program.cs
└── docs/              # Screenshots, mockups
```

## Getting Started

### Prerequisites
- Node.js 18+
- .NET 8 SDK

### 1. Clone and navigate
```bash
git clone <your-repo-url>
cd job-tracker
```

### 2. Start the Backend
```bash
cd backend
dotnet restore
dotnet run
```
API runs at `https://localhost:5000` (or `http://localhost:5000`)

### 3. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at `http://localhost:3000`

The frontend is already configured to proxy API requests to the backend.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/jobs` | Get all applications |
| GET | `/api/jobs/{id}` | Get single application |
| POST | `/api/jobs` | Create application |
| PUT | `/api/jobs/{id}` | Update application |
| DELETE | `/api/jobs/{id}` | Delete application |

## Database Schema

```sql
CREATE TABLE JobApplications (
    Id INTEGER PRIMARY KEY AUTOINCREMENT,
    Company TEXT NOT NULL,
    Title TEXT NOT NULL,
    Link TEXT,
    DateApplied TEXT NOT NULL,
    Status TEXT NOT NULL,
    Notes TEXT,
    FollowUpDate TEXT,
    CreatedAt TEXT NOT NULL,
    UpdatedAt TEXT NOT NULL
);
```

## Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy the `dist` folder to Vercel
```

### Backend (Render / Azure)
```bash
cd backend
dotnet publish -c Release
# Deploy the published output
```

## License

MIT
