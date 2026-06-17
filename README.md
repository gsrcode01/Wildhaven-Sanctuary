# 🌿 Wildlife Sanctuary DBMS

A premium, full-stack database management system for wildlife sanctuary operations. This project features a React (Vite) frontend with a polished, modern user interface, integrated with a Django REST Framework backend to manage animals, species, habitats, staff, medical records, and visitors.

---

## ✨ Features & Design Highlights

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
    A[React Frontend - Vite] <-->|axios REST API| B[Django REST Backend]
    B <-->|ORM| C[(SQLite Database)]
```

### 1. Frontend (React + Vite)
- Serves the user interface for sanctuary operations, dashboards, and pages.
- Leverages **TailwindCSS** and **Framer Motion** for smooth transitions, micro-animations, and responsive layouts.
- Primary pages located in `frontend/src/pages/` and modular cards in `frontend/src/components/`.

### 2. Backend (Django REST Framework)
- Exposes REST API endpoints for full CRUD operations on all resources.
- Performs data validation and enforces database constraint rules.
- Local administration console available at `/admin/`.

### 3. Database Layer
- Defaults to a zero-configuration local SQLite database (`backend/db.sqlite3`).
- Can optionally connect to a production-grade MySQL server by configuring environment variables (`USE_MYSQL=true`).
- Initial setup schemas are archived in `database/schema.sql`.

---

## 🚀 Local Setup Instructions

### Prerequisites
- Python 3.10+
- Node.js 18+
- npm 9+

---

### 1. Backend Setup (Django)

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Activate your virtual environment and install dependencies:
   ```bash
   # On Windows (cmd/powershell):
   ..\.venv_win\Scripts\activate
   pip install -r requirements.txt

   # On macOS/Linux:
   source ../.venv/bin/activate
   pip install -r requirements.txt
   ```
3. Run migrations to initialize the database:
   ```bash
   python manage.py migrate
   ```
4. (Optional) Populate the database with sample data:
   ```bash
   python manage.py populate_db
   ```
5. Start the backend development server:
   ```bash
   python manage.py runserver
   ```
   *The API root will be active at: http://127.0.0.1:8000/api/*

---

### 2. Frontend Setup (React + Vite)

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install package dependencies:
   ```bash
   npm install
   ```
3. Start the hot-reloading development server:
   ```bash
   npm run dev
   ```
   *The frontend application will be active at: http://localhost:5173*

---

## 🗂️ Project Directory Map

```text
DBMS/
├── backend/                  # Django project root
│   ├── sanctuary_backend/    # Settings and routing
│   ├── animals/              # Animal module
│   ├── habitats/             # Habitats module
│   ├── species/              # Species module
│   └── staff/                # Staff module
├── frontend/                 # React client project
│   ├── public/               # Static gallery photos & logo
│   └── src/                  # Component logic & styles
├── database/                 # raw SQL schemas
├── docker-compose.yml        # Optional frontend proxy configuration
├── QUICKSTART.md             # Developer quickstart cheatsheet
└── README.md                 # Project documentation
```

## 🔐 API Reference Endpoints

All data queries are routed through `/api/`:
- `GET / POST / PUT / DELETE` `/api/animals/`
- `GET / POST / PUT / DELETE` `/api/species/`
- `GET / POST / PUT / DELETE` `/api/habitats/`
- `GET / POST / PUT / DELETE` `/api/staff/`
- `GET / POST / PUT / DELETE` `/api/visitors/`
- `GET / POST / PUT / DELETE` `/api/medical-records/`
