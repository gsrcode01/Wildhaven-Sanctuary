# Wildlife Sanctuary DBMS — Backend Setup Guide

## Project Structure

```
sanctuary_backend/
├── manage.py
├── requirements.txt
├── sanctuary_backend/          # Django project config
│   ├── __init__.py             # PyMySQL bootstrap
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
├── animals/                    # Animal CRUD + search/filter
├── species/                    # Species management
├── habitats/                   # Habitat management
├── staff/                      # Staff management
├── visitors/                   # Visitor management
└── medical_records/            # Medical records with date validation
```

---

## 1. Prerequisites

- Python 3.10+ (project tested on 3.14)
- MySQL 8.x running locally
- MySQL root access (or a dedicated DB user)

---

## 2. Create the MySQL Database

Open the MySQL shell and run:

```sql
CREATE DATABASE wildlife_sanctuary CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

If you use a password for root, note it for Step 4.

---

## 3. Create and Activate a Virtual Environment

```bash
cd sanctuary_backend
python3 -m venv env_sanctuary
source env_sanctuary/bin/activate        # macOS / Linux
# env_sanctuary\Scripts\activate         # Windows
```

---

## 4. Install Dependencies

```bash
pip install -r requirements.txt
```

---

## 5. Configure Database Password

Open `sanctuary_backend/settings.py` and update the `DATABASES` block:

```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'wildlife_sanctuary',
        'USER': 'root',
        'PASSWORD': 'YOUR_MYSQL_PASSWORD',   # <-- set this
        'HOST': '127.0.0.1',
        'PORT': '3306',
        ...
    }
}
```

---

## 6. Run Migrations

```bash
python manage.py makemigrations species habitats animals staff visitors medical_records
python manage.py migrate
```

---

## 7. Create a Superuser (Admin Panel)

```bash
python manage.py createsuperuser
```

Follow the prompts for username, email, and password.

---

## 8. Start the Development Server

```bash
python manage.py runserver
```

The API will be available at: **http://127.0.0.1:8000**

The Admin Panel will be available at: **http://127.0.0.1:8000/admin**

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

---

## CORS

The React frontend at `http://localhost:5173` is already allowed in `settings.py`.
To allow additional origins, edit `CORS_ALLOWED_ORIGINS` in `settings.py`.
