# 🌿 Wildhaven Sanctuary Portal

A premium, full-stack database management system for wildlife sanctuary operations. This project features a React (Vite) frontend with a polished, modern user interface, integrated with a Node.js + Express backend to manage animals, species, habitats, staff, medical records, and visitors.

---

## 🚀 Features & Design Highlights

### 🎨 Clean & Modern Card Layouts
- **Bracketless Design**: Cards are completely free of raw brackets (e.g. `[M]`) and plain-text abbreviation initials. Only clean, capitalized type badges (e.g., `MOUNTAIN`, `FOREST`) are displayed.
- **Removed Letter Overlays**: Replaced the big, dark SVG placeholder background letters (like `M` and `F`) with clean, elegant linear gradients.

### 📸 High-Resolution Visual Galleries
- **Real Animal Photos**: Live animal cards map each resident animal to specific, high-quality, verified photos based on their species.
- **Visual Species Database**: Species cards pull direct, matching high-resolution photographs from the gallery instead of rendering generic SVG patterns.
- **Landscape Habitat Visuals**: Habitats feature premium, real-life stock photos corresponding to their habitat types (Grassland, Forest, Wetland, Savanna, Desert, Mountain, Coastal, Tropical, Alpine).
- **Clean Staff Directory**: Staff profiles display modern, premium avatar indicators instead of plain-text abbreviations.

---

## 🏛️ System Architecture

```mermaid
graph TD
    A[React Frontend - Vite] <-->|axios REST API| B[Node.js + Express Backend]
    B <-->|Native SQLite/MySQL| C[(Database Layer)]
```

### 1. Frontend (React 19 + Vite 7)
- Serves the user interface for sanctuary operations, dashboards, and pages.
- Leverages **TailwindCSS v4** and **Framer Motion** for smooth transitions, micro-animations, and responsive layouts.
- Primary pages located in `frontend/src/pages/` and modular cards in `frontend/src/components/`.

### 2. Backend (Node.js + Express)
- Exposes REST API endpoints for full CRUD operations on all resources.
- Performs field-level data validation and database constraints enforcement.
- Built using native `node:sqlite` connection for SQLite (zero extra binary dependencies) or `mysql2` for MySQL.

### 3. Database Layer
- Defaults to a zero-configuration local SQLite database (`backend/db.sqlite3`).
- Can optionally connect to a production-grade MySQL server by configuring environment variables (`USE_MYSQL=true`).
- Initial setup schemas are archived in `database/schema.sql`.

---

## 🗂️ Project Directory Map

```text
Wildhaven-Sanctuary-Portal/
├── backend/                  # Node.js + Express backend
│   ├── server.js             # Main server entrypoint
│   ├── db.js                 # Database connection adapter
│   ├── routes/               # API endpoint routes
│   └── scripts/              # Seed scripts
├── frontend/                 # React client project
│   ├── public/               # Static gallery photos & logo
│   └── src/                  # Component logic & styles
├── database/                 # Raw SQL database schemas
├── docker-compose.yml        # Optional multi-container orchestration configuration
├── QUICKSTART.md             # Developer quickstart cheatsheet
└── README.md                 # Primary documentation
```

---

## 🔧 Installation & Setup

### Prerequisites
- Node.js 18+
- npm 9+

---

### 1. Backend Setup (Node.js + Express)

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install package dependencies:
   ```bash
   npm install
   ```
3. *(Optional)* Configure environment variables by creating a `.env` file in the `backend/` directory:
   ```env
   # Database Selector (defaults to false / SQLite)
   USE_MYSQL=false

   # SQLite Config
   SQLITE_PATH=./db.sqlite3

   # MySQL Config (if USE_MYSQL=true)
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_NAME=wildlife_sanctuary
   DB_USER=root
   DB_PASSWORD=your_password
   ```
4. Populate the database with sample data (warning: this will recreate and seed all tables):
   ```bash
   npm run db:populate
   ```
5. Start the backend server in development mode:
   ```bash
   npm run dev
   ```
   *The API root will be active at: http://127.0.0.1:8000/api/*

---

### 2. Frontend Setup (React + Vite)

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install package dependencies:
   ```bash
   npm install
   ```
3. Start the Vite hot-reloading development server:
   ```bash
   npm run dev
   ```
   *The frontend application will be active at: http://localhost:5173*

---

## 🔐 API Reference Endpoints

All data queries are routed through `/api/`.

| Resource | Endpoint | Methods | Description |
|---|---|---|---|
| **Animals** | `/api/animals/` | `GET`, `POST` | List and create resident animals |
| **Animal Details** | `/api/animals/:id/` | `GET`, `PUT`, `DELETE` | View, update, or delete specific animal |
| **Species** | `/api/species/` | `GET`, `POST` | List and create species classifications |
| **Species Details** | `/api/species/:id/` | `GET`, `PUT`, `DELETE` | View, update, or delete specific species |
| **Habitats** | `/api/habitats/` | `GET`, `POST` | List and create sanctuary zones |
| **Habitat Details** | `/api/habitats/:id/` | `GET`, `PUT`, `DELETE` | View, update, or delete specific habitat |
| **Staff** | `/api/staff/` | `GET`, `POST` | List and create staff records |
| **Staff Details** | `/api/staff/:id/` | `GET`, `PUT`, `DELETE` | View, update, or delete specific staff member |
| **Visitors** | `/api/visitors/` | `GET`, `POST` | List and create visitor check-ins |
| **Visitor Details** | `/api/visitors/:id/` | `GET`, `PUT`, `DELETE` | View, update, or delete specific visitor |
| **Medical Records** | `/api/medical-records/` | `GET`, `POST` | List and create treatment logs |
| **Medical Details** | `/api/medical-records/:id/` | `GET`, `PUT`, `DELETE` | View, update, or delete specific record |

### Query and Search Filters
You can search and filter list results via query parameters:
* `GET /api/animals/?search=lion` (matches animal name or species)
* `GET /api/animals/?Health_Status=Sick` (filters by health status)
* `GET /api/staff/?Role=Veterinarian` (filters by staff role)

---

## 🛡️ Validation Rules

The backend strictly enforces the following validation checks:
- **Age**: Must be `0` or greater.
- **Contact Number**: 10-15 characters, optional leading `+`.
- **Treatment Date**: Cannot be in the future.
- **Permit Number**: Must be unique per visitor record.