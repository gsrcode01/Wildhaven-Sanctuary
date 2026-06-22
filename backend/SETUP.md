# Wildlife Sanctuary DBMS — Backend Setup Guide (Node.js & Express)

## Project Structure

```
backend/
├── server.js              # Main server entrypoint
├── package.json           # npm scripts and dependencies
├── models/                # Sequelize database models & connection index
│   ├── index.js           # Connection helper (MySQL / SQLite)
│   ├── Animal.js
│   ├── Habitat.js
│   ├── Species.js
│   ├── Staff.js
│   ├── Visitor.js
│   └── MedicalRecord.js
├── routes/                # Express API routes
│   ├── animals.js
│   ├── habitats.js
│   ├── species.js
│   ├── staff.js
│   ├── visitors.js
│   └── medicalRecords.js
└── scripts/
    └── populate_db.js     # Database seeder script
```

---

## 1. Prerequisites

- Node.js 18+
- (Optional) MySQL 8.x running locally if database dialect is changed to MySQL

---

## 2. Configuration & Installation

Go to the backend directory and install the packages:

```bash
cd backend
npm install
```

### Database configuration:
By default, the backend connects to the SQLite database (`backend/db.sqlite3`).

To use MySQL:
Set the following environment variables:
- `USE_MYSQL=true`
- `DB_NAME=wildlife_sanctuary`
- `DB_USER=root`
- `DB_PASSWORD=your_password`
- `DB_HOST=127.0.0.1`
- `DB_PORT=3306`

---

## 3. Seed / Populate Database

To populate/seed the database with sample data (this wipes the existing tables and populates them fresh):

```bash
npm run db:populate
```

---

## 4. Start the Development Server

To run the server in development mode with hot-reloading:

```bash
npm run dev
```

Or start the server normally:

```bash
npm start
```

The API will be available at: **http://127.0.0.1:8000**

---

## API Endpoints

| Resource        | Endpoint                     | Methods                 |
| --------------- | ---------------------------- | ----------------------- |
| Animals         | `/api/animals/`              | GET, POST               |
| Animal detail   | `/api/animals/{id}/`         | GET, PUT, PATCH, DELETE |
| Species         | `/api/species/`              | GET, POST               |
| Species detail  | `/api/species/{id}/`         | GET, PUT, PATCH, DELETE |
| Habitats        | `/api/habitats/`             | GET, POST               |
| Habitat detail  | `/api/habitats/{id}/`        | GET, PUT, PATCH, DELETE |
| Staff           | `/api/staff/`                | GET, POST               |
| Staff detail    | `/api/staff/{id}/`           | GET, PUT, PATCH, DELETE |
| Visitors        | `/api/visitors/`             | GET, POST               |
| Visitor detail  | `/api/visitors/{id}/`        | GET, PUT, PATCH, DELETE |
| Medical Records | `/api/medical-records/`      | GET, POST               |
| Record detail   | `/api/medical-records/{id}/` | GET, PUT, PATCH, DELETE |

### Search & Filter Examples

```
GET /api/animals/?search=lion
GET /api/animals/?search=Forest          (searches habitat location)
GET /api/animals/?Health_Status=Healthy
GET /api/animals/?Species=1&Habitat=2
GET /api/staff/?Role=Veterinarian
GET /api/visitors/?Entry_Date=2025-01-15
GET /api/medical-records/?search=Malaria
```

---

## Validation Rules

| Field            | Rule                               |
| ---------------- | ---------------------------------- |
| `Age`            | Cannot be negative (min 0)         |
| `Contact_Number` | 10–15 digits, optional leading `+` |
| `Treatment_Date` | Cannot be in the future            |
| `Permit_Number`  | Must be unique per visitor         |
