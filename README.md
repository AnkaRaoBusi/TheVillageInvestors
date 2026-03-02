# 🌿 The Village Investors

A full-stack website with 5 pages (Home, Yourself, Earth, Stocks, Generosity), complete admin panel for managing hero banners, blog articles, logo, and contact messages.

## ✨ Features

- **5 Beautiful Pages**: Home, Yourself, Earth, Stocks, Generosity
- **Hero Slider**: Admin-controlled rotating banners per page
- **Blog System**: Create, edit, delete articles with images and important links
- **Logo Upload**: Upload your logo from admin panel (appears in navbar & footer)
- **Contact Form**: Visitors submit messages, admin reads them in dashboard
- **Premium Design**: Cormorant Garamond + Jost fonts, gold/forest theme, smooth animations
- **Admin Portal**: Secure JWT-authenticated admin dashboard at `/admin`
- **Render-Ready**: Includes `render.yaml` for one-click Render.com deployment

## 🗂 Project Structure

```
village-investors/
├── backend/              # Node.js + Express API
│   ├── models/           # MongoDB schemas (User, Banner, Blog, Contact, Settings)
│   ├── routes/           # API routes (auth, banners, blogs, contact, settings)
│   ├── middleware/       # JWT auth, Multer file upload
│   ├── uploads/          # Uploaded images (auto-created)
│   └── server.js         # Entry point
├── frontend/             # React app
│   ├── src/
│   │   ├── components/   # Navbar, HeroSlider, BlogCard, Footer, etc.
│   │   ├── pages/        # Home, Yourself, Earth, Stocks, Generosity, BlogDetail
│   │   ├── pages/admin/  # AdminLogin, AdminDashboard
│   │   ├── context/      # AuthContext
│   │   ├── hooks/        # useScrollReveal
│   │   └── utils/        # API axios instance
│   └── public/
├── render.yaml           # Render.com deployment config
└── README.md
```

## 🚀 Local Development

### Prerequisites
- Node.js 18+
- MongoDB (local or MongoDB Atlas)

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd village-investors

# Install backend
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI

# Install frontend
cd ../frontend
npm install
cp .env.example .env
```

### 2. Configure Environment

**Backend** (`backend/.env`):
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/village-investors
JWT_SECRET=your_super_secret_key_change_this
FRONTEND_URL=http://localhost:3000
```

**Frontend** (`frontend/.env`):
```
REACT_APP_API_URL=http://localhost:5000/api
```

### 3. Create Admin Account (First Time Setup)
```bash
curl -X POST http://localhost:5000/api/auth/setup \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "YourStrongPassword123"}'
```

### 4. Run Development Servers
```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend  
cd frontend && npm start
```

Visit: 
- **Website**: http://localhost:3000
- **Admin**: http://localhost:3000/admin/login

## 🌐 Deploy to Render.com

### Option A: Automatic (recommended)
1. Push code to GitHub
2. Go to [render.com](https://render.com) → **New → Blueprint**
3. Connect your GitHub repo
4. Render detects `render.yaml` automatically
5. Set environment variables:
   - `MONGODB_URI` (use MongoDB Atlas)
   - `FRONTEND_URL` (your frontend Render URL)
   - `REACT_APP_API_URL` (your backend Render URL + `/api`)

### Option B: Manual Deploy
1. **Backend**: New Web Service → Node → Root: `backend` → Build: `npm install` → Start: `node server.js`
2. **Frontend**: New Static Site → Root: `frontend` → Build: `npm install && npm run build` → Publish: `build`

### MongoDB Atlas (Free)
1. Create account at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create free M0 cluster
3. Get connection string → paste as `MONGODB_URI`

## 🔐 Admin Panel Usage

1. **Login**: Go to `/admin/login`
2. **Upload Logo**: Admin → Settings → Upload Logo
3. **Add Banners**: Admin → Hero Banners → New Banner (choose page, add title, upload image)
4. **Publish Articles**: Admin → Articles → New Article (choose page, add content, important links)
5. **Read Messages**: Admin → Messages (shows contact form submissions)

## 📄 Admin API Reference

All admin endpoints require `Authorization: Bearer <token>` header.

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Admin login |
| POST | `/api/auth/setup` | Create first admin (one-time) |
| GET | `/api/banners/:page` | Get banners for page (public) |
| POST | `/api/banners` | Create banner |
| PUT | `/api/banners/:id` | Update banner |
| DELETE | `/api/banners/:id` | Delete banner |
| GET | `/api/blogs/page/:page` | Get blogs for page (public) |
| GET | `/api/blogs/:id` | Get single blog (public) |
| POST | `/api/blogs` | Create blog |
| PUT | `/api/blogs/:id` | Update blog |
| DELETE | `/api/blogs/:id` | Delete blog |
| POST | `/api/contact` | Submit contact form (public) |
| GET | `/api/contact` | Get all messages (admin) |
| POST | `/api/settings/logo/upload` | Upload site logo |

## 🎨 Design System

- **Primary Font**: Cormorant Garamond (headings)
- **Body Font**: Jost (body text)
- **Forest Green**: `#2C4A3E` (primary brand color)
- **Gold**: `#C9A84C` (accent)
- **Cream**: `#FAF7F2` (background)
- **Effects**: Scroll reveal animations, hero parallax zoom, card hover lifts, smooth transitions

## 📦 Tech Stack

- **Frontend**: React 18, React Router v6, Axios
- **Backend**: Node.js, Express 4, Mongoose
- **Database**: MongoDB
- **Auth**: JWT + bcryptjs
- **File Upload**: Multer
- **Deployment**: Render.com
