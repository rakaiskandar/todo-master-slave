# 📝 TodoLohya - Todo List App with PostgreSQL Master-Slave Replication

## 📖 Deskripsi Proyek
Implementasi Replikasi Master-Slave Database PostgreSQL dengan HAProxy untuk memenuhi tugas besar mata kuliah **Administrasi Sistem dan Infrastruktur Jaringan**.

Aplikasi Todo List modern dengan arsitektur full-stack yang menerapkan konsep database replication untuk high availability dan load balancing menggunakan HAProxy sebagai proxy database.

## ⚒️ Tech Stack

### Frontend
- **React 18.2.0** - Library UI
- **Vite 7.2.6** - Build tool & dev server
- **@dnd-kit** - Drag and drop functionality
- **Nginx** - Web server untuk production

### Backend
- **Hono.js 4.0.0** - Lightweight web framework
- **Node.js 20** - Runtime environment
- **PostgreSQL** - Relational database

### Infrastructure
- **Docker & Docker Compose** - Containerization
- **HAProxy** - Load balancer & database proxy
- **PostgreSQL Replication** - Master-Slave architecture

### Database Features
- 🔄 **Master-Slave Replication** - Data redundancy & high availability
- ⚖️ **Load Balancing** - HAProxy distributes database connections
- 🔍 **Health Check** - Automatic failover on database failure
- 📊 **Connection Pooling** - Efficient database connection management

## 📁 Struktur Proyek

```
todolohya/
├── app/                      # Frontend React
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── TodoForm.jsx  # Modal form component
│   │   │   ├── TodoItem.jsx  # Todo card with 3 zones
│   │   │   ├── TodoList.jsx  # List with drag & drop
│   │   │   └── styles/       # Component styles
│   │   ├── assets/           # SVG cursor assets
│   │   ├── App.jsx           # Root component
│   │   └── index.css         # Global styles
│   ├── Dockerfile            # Multi-stage build
│   ├── vite.config.js        # Vite configuration
│   └── package.json
│
├── server/                   # Backend Hono.js
│   ├── src/
│   │   ├── index.js          # Main server & API routes
│   │   ├── db.js             # PostgreSQL connection
│   │   └── init-db.js        # Auto table creation
│   ├── Dockerfile            # Node.js container
│   └── package.json
│
├── haproxy/
│   └── haproxy.cfg           # HAProxy configuration
│
├── docker-compose.yml        # Orchestration
└── README.md
```

## 📦 Instalasi & Menjalankan

### Prerequisites
- Docker & Docker Compose
- PostgreSQL Master-Slave sudah terkonfigurasi di VM
- Node.js 20+ (untuk development)

### Development Mode

**1. Clone Repository**
```bash
git clone <repository-url>
cd todolohya
```

**2. Setup Backend**
```bash
cd server
npm install
cp .env.example .env.local
# Edit .env.local sesuai konfigurasi database lokal
npm run dev
```

**3. Setup Frontend**
```bash
cd app
npm install
cp .env.example .env.local
npm run dev
```

Frontend: http://localhost:5173
Backend API: http://localhost:3000

### Production Mode dengan Docker

**1. Konfigurasi Environment**
```bash
# Setup backend environment
cp server/.env.example server/.env.production
# Edit server/.env.production

# Setup frontend environment
cp app/.env.example app/.env.production
# Edit app/.env.production
```

**2. Build & Run dengan Docker Compose**
```bash
docker-compose up -d --build
```

**3. Cek Container Status**
```bash
docker-compose ps
```

**4. Lihat Logs**
```bash
docker-compose logs -f
```

**5. Stop Services**
```bash
docker-compose down
```
