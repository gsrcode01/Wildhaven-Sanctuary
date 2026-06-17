# 🚀 WILDLIFE SANCTUARY DBMS - QUICK START GUIDE

## Your Website is Ready! Here's how to run it:

### Terminal 1: Backend

```bash
cd /Users/Khetesh/Desktop/Projectsssssssss/DBMS/backend
./env_sanctuary/bin/python manage.py runserver
```

✓ Runs on: http://127.0.0.1:8000

### Terminal 2: Frontend

```bash
cd /Users/Khetesh/Desktop/Projectsssssssss/DBMS/frontend
npm run dev
```

✓ Runs on: http://localhost:5173

## Open Your Browser

🌐 **Go to: http://localhost:5173**

## What You'll See

✅ **Dashboard** - Overview of sanctuary statistics
✅ **Animals** - Browse 85+ animals with photos
✅ **Species** - Complete species catalog
✅ **Habitats** - Sanctuary habitat zones
✅ **Staff** - Staff member directory
✅ **Visitors** - Visitor permit tracking
✅ **Medical Records** - Animal health history

## Admin Panel

Visit: http://127.0.0.1:8000/admin
(For advanced management & data editing)

## API Status

- Backend API: ✅ Running on http://127.0.0.1:8000/api
- Database: ✅ SQLite with 85+ sample animals
- Frontend: ✅ Connected to backend
- CORS: ✅ Configured

## Database Sample Data

The database contains:

- 85+ Animals
- 7 Species
- 4+ Habitats
- 5+ Staff Members
- 5+ Visitor Records
- Medical Records

## If Data Doesn't Show

1. **Refresh the browser** (Cmd+R or Ctrl+R)
2. **Clear cache** (Cmd+Shift+R)
3. **Check console** (F12 → Console tab for errors)

## Troubleshooting

| Issue               | Solution                                           |
| ------------------- | -------------------------------------------------- |
| "No animals found"  | Refresh browser & check backend is running         |
| API errors          | Ensure backend on :8000 and frontend on :5173      |
| Can't connect       | Check both terminals - they must keep running      |
| Port already in use | `pkill -f "runserver"` or `pkill -f "npm run dev"` |

## Docker Deployment (Production)

Backend is intentionally not dockerized in this project.

If you want to run only the frontend in Docker (while backend stays local on port 8000):

```bash
docker compose up --build -d
```

Access frontend at: http://localhost

---

**Everything is configured and ready to go! 🎉**
