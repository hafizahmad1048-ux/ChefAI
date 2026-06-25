# ChefAI 🍳

ChefAI is a complete MERN stack project that generates structured recipes from ingredients using the Gemini API, lets users sign up/login with JWT authentication, and saves generated recipes to MongoDB.

## Tech Stack

- Frontend: React + Vite + Tailwind CSS + React Router
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- Auth: JWT + bcrypt password hashing
- AI: Google Gemini API through REST `generateContent`

## Folder Structure

```txt
ChefAI/
├── backend/
│   ├── package.json
│   ├── .env.example
│   └── src/
│       ├── server.js
│       ├── config/
│       │   └── db.js
│       ├── controllers/
│       │   ├── authController.js
│       │   └── recipeController.js
│       ├── middleware/
│       │   ├── authMiddleware.js
│       │   └── errorMiddleware.js
│       ├── models/
│       │   ├── Recipe.js
│       │   └── User.js
│       ├── routes/
│       │   ├── authRoutes.js
│       │   └── recipeRoutes.js
│       └── utils/
│           └── geminiClient.js
├── frontend/
│   ├── package.json
│   ├── .env.example
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── index.css
│       ├── api/
│       │   └── axios.js
│       ├── components/
│       │   ├── EmptyState.jsx
│       │   ├── Loader.jsx
│       │   ├── Navbar.jsx
│       │   ├── ProtectedRoute.jsx
│       │   └── RecipeCard.jsx
│       ├── context/
│       │   └── AuthContext.jsx
│       └── pages/
│           ├── Dashboard.jsx
│           ├── Login.jsx
│           ├── MyRecipes.jsx
│           ├── NotFound.jsx
│           └── Signup.jsx
├── package.json
└── README.md
```

## Required Environment Variables

Create `backend/.env`:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/chefai
JWT_SECRET=replace_with_a_long_random_secret
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash
CLIENT_URL=http://localhost:5173
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Important backend variables:

```env
GEMINI_API_KEY=your_gemini_api_key_here
MONGO_URI=mongodb://localhost:27017/chefai
JWT_SECRET=replace_with_a_long_random_secret
```

## How to get a free Gemini API key

1. Open Google AI Studio.
2. Sign in with your Google account.
3. Go to **Get API key**.
4. Create or select a Google Cloud project.
5. Copy the key and paste it into `backend/.env` as `GEMINI_API_KEY`.

The project defaults to `gemini-2.5-flash`. You can change it through `GEMINI_MODEL` in `backend/.env`.

## Run Locally

```bash
cd ChefAI
npm install
npm run install:all
```

Create the `.env` files from `.env.example`, then run:

```bash
npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:5000

## API Routes

### Auth

```txt
POST /api/auth/signup
POST /api/auth/login
GET  /api/auth/me
```

### Recipes

```txt
POST   /api/recipes/generate
POST   /api/recipes/save
GET    /api/recipes/my
DELETE /api/recipes/:id
```

All recipe routes require a JWT token in the Authorization header:

```txt
Authorization: Bearer <token>
```

## Production Checklist

- Use MongoDB Atlas for production.
- Set strong `JWT_SECRET`.
- Set `NODE_ENV=production`.
- Add your deployed frontend URL to `CLIENT_URL`.
- Deploy backend on Render/Railway/Fly.io and frontend on Vercel/Netlify.
- Never commit `.env` files.
