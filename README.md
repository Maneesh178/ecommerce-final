
# E-commerce Final Version — Multilingual + Auth + Admin Panel

## Features
- Language selector (English, Hindi, Spanish) shown on first visit.
- Multilingual UI via react-i18next; entire app translates including auth pages.
- User registration & login (name, email, password) with bcrypt + JWT.
- Admin role support and Admin Panel (protected) to manage products (CRUD).
- Cart management; persistent to MongoDB for logged-in users.
- Buy Now flow (records purchases in user profile).
- In-app toast notifications for register/login/add-to-cart/purchase.
- Profile avatar with recent purchases and logout.
- Responsive UI (Tailwind).
- Backend uses Helmet, supports MongoDB Atlas, falls back to in-memory seed for quick dev.

## Dev seeded admin account (only for development if DB empty)
If you run backend without a MongoDB URI, the server will seed an admin user when collections are empty:
- email: admin@admin.com
- password: adminpass

If using MongoDB Atlas, create an admin user manually or register and set role in DB.

## Run commands
### Backend
cd backend
npm install
# copy .env.example to .env and set MONGO_URI and JWT_SECRET if using Atlas
npm run dev

### Frontend
cd frontend
npm install
npm run dev

Frontend on http://localhost:5173 (proxies /api to http://localhost:5000)
