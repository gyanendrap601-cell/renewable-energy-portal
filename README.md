# 🌱 Community Renewable Energy Awareness and Management Portal

A web-based platform designed to promote renewable energy adoption and help communities understand, estimate, and manage their clean energy potential.

The portal provides renewable energy information, solar energy recommendations, savings calculations, and a community dashboard to track energy generation and environmental impact.

## 🚀 Features

### 1. Renewable Energy Solutions
- Explore solar, wind, biogas, and other renewable energy solutions.
- Learn about clean energy adoption and its benefits.

### 2. Energy Calculator
- Estimate solar energy generation based on electricity consumption and available roof area.
- Calculate estimated electricity bill savings.
- Estimate carbon emission reductions.

### 3. Solar Advisor
- Get solar panel recommendations based on user requirements.
- Compare panel technologies such as Mono PERC, TOPCon, Polycrystalline, and Bifacial.
- Estimate system capacity, installation cost, savings, and payback period.

### 4. Community Dashboard
- Track registered households.
- Monitor estimated energy generation.
- View total money saved.
- Track carbon emission reductions.
- Visualize community renewable energy adoption.

### 5. Installer Information
- Explore solar installation service providers.
- Find relevant installer details for further enquiries.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- shadcn/ui
- Lucide React
- Recharts
- Axios

**Backend**
- Python
- FastAPI
- SQLAlchemy

**Database**
- PostgreSQL
- Supabase

**Tools**
- Visual Studio Code
- Git and GitHub

## 📂 Project Structure

```text
renewable-energy-portal/
│
├── backend/
│   ├── app/
│   │   ├── db/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   └── test_db.py
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   └── lib/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites
- Python
- Node.js and npm
- PostgreSQL database

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd renewable-energy-portal
```

### 2. Start the backend

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment on Windows:

```bash
.venv\Scripts\activate
```

Install the backend dependencies:

```bash
pip install fastapi uvicorn sqlalchemy "psycopg[binary]" python-dotenv
```

Create a `.env` file inside the backend folder and configure:

```env
DATABASE_URL=your_postgresql_connection_string
```

Start the API:

```bash
uvicorn app.main:app --reload
```

Backend URL: `http://127.0.0.1:8000`

API documentation: `http://127.0.0.1:8000/docs`

### 3. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## 📊 Project Impact

The platform aims to support communities in understanding:

- Renewable energy generation potential.
- Estimated electricity cost savings.
- Carbon emission reduction.
- Household-level and community-level adoption.

*All calculator outputs are indicative estimates and depend on actual installation conditions, local tariffs, equipment, and other factors.*

## 🎯 Project Objective

To make renewable energy information and planning more accessible to communities by combining energy estimation, solar recommendations, and community-level monitoring in one platform.

## 🔮 Future Scope

- Integration with real-time solar generation monitoring.
- Government subsidy and policy information.
- User authentication and role-based access.
- Interactive maps of verified renewable energy installers.
- Downloadable community energy reports.
- Advanced analytics and predictive energy insights.

## 👨‍💻 Author

Developed as a Community Renewable Energy Awareness and Management Portal project.

---

**Building a cleaner and more sustainable future, one community at a time. 🌍**