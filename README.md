# EXEDU — Online CV Builder

**Build your professional identity. Create a CV that stands out.**

EXEDU is a full-stack online CV builder designed to help users create, customize, manage, and share professional CVs. It provides an organized CV-building experience with customizable templates, live previews, PDF exports, and profile management.

## Features

- **User Authentication** — Secure registration and login with JWT authentication.
- **Dashboard** — View CV activity, profile completion, and analytics.
- **CV Management** — Create, edit, and manage multiple CVs.
- **CV Builder** — Add and organize education, work experience, skills, projects, and certifications.
- **Template Gallery** — Browse and select CV templates.
- **Live Preview** — Preview your CV while editing.
- **PDF Export** — Generate downloadable CV documents.
- **Public CV Sharing** — Publish a CV and share its public link.
- **Profile Management** — Manage personal and professional information.
- **Analytics** — Track CV-related activity and views.
- **Account Settings** — Manage account preferences and settings.

## Technology Stack

### Frontend
- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- TanStack React Query
- React Hook Form
- Zod
- Axios
- React Router
- Framer Motion
- Lucide React

### Backend
- Python
- Django 6
- Django REST Framework
- Simple JWT
- PostgreSQL
- Pillow
- ReportLab

## Project Structure

```text
Exedu/
│
├── backend/
│   ├── accounts/
│   ├── analytics/
│   ├── config/
│   ├── cvs/
│   ├── profiles/
│   ├── templates_app/
│   ├── manage.py
│   └── requirements.txt
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── features/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── providers/
│   │   ├── routes/
│   │   ├── types/
│   │   └── utils/
│   └── package.json
│
└── README.md
```

## Getting Started

Follow these instructions to run EXEDU locally.

### Prerequisites

Install the following:

- Python
- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/faathishhh/Exedu.git
cd Exedu
```

### 2. Backend Setup

Open a terminal in the project root.

Navigate to the backend:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file inside the `backend` folder.

Add your own configuration:

```env
SECRET_KEY=your_django_secret_key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

DB_NAME=exedu_db
DB_USER=your_postgres_username
DB_PASSWORD=your_postgres_password
DB_HOST=localhost
DB_PORT=5432
```

Create the PostgreSQL database named `exedu_db` before running migrations.

**Important:** Never commit your actual `.env` file, database password, or Django secret key.

### 4. Run Backend Migrations

Make sure PostgreSQL is running, then execute:

```bash
python manage.py migrate
```

Create an administrator account if needed:

```bash
python manage.py createsuperuser
```

Start the Django development server:

```bash
python manage.py runserver
```

The backend will be available at:

`http://127.0.0.1:8000/`

### 5. Frontend Setup

Open a second terminal and navigate to the frontend:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file inside the `client` folder:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

Start the frontend development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

`http://localhost:5173/`

## API Endpoints

The backend provides the following API groups:

| API Group | Endpoint |
|---|---|
| Authentication | `/api/auth/` |
| Profile | `/api/profile/` |
| CV Management | `/api/cvs/` |
| Templates | `/api/templates/` |
| Analytics | `/api/analytics/` |

## Available Frontend Scripts

Run these commands inside the `client` directory.

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build production frontend |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

## Security

- JWT-based authentication.
- Environment-based secret configuration.
- Protected frontend routes.
- Environment files and generated files should remain outside Git.

## Author

**Fathima Shakira P T**

GitHub: [@faathishhh](https://github.com/faathishhh)

LinkedIn: [Fathima Shakira](https://www.linkedin.com/in/fathima-shakira-24b45b2b3/)

---

*EXEDU — Build your professional identity.*
