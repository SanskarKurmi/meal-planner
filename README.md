# 🍴 Dishcovery - Meal Planner App

A full-stack meal planning application built with React, Node.js, Express, and MySQL. Plan your meals, discover recipes, and manage your nutrition with an intuitive interface and theme support.

![Meal Planner](https://img.shields.io/badge/React-18.2.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-16+-green)
![MySQL](https://img.shields.io/badge/MySQL-8.0-orange)
![Express](https://img.shields.io/badge/Express-4.18.0-black)

## ✨ Features

- **🎨 Theme Support**: Light and dark mode with smooth transitions
- **🔐 Authentication**: Firebase-based user authentication
- **📅 Meal Planning**: Create and manage weekly meal plans
- **🍳 Recipe Discovery**: Search recipes from Spoonacular and TheMealDB APIs
- **📱 Responsive Design**: Mobile-first design with modern UI
- **🎯 User Management**: Personal recipe collections and meal tracking
- **🔍 Advanced Search**: Find recipes by ingredients, cuisine, or dietary preferences

## 🚀 Tech Stack

### Frontend
- **React 18** with React Router for navigation
- **CSS3** with custom properties for theming
- **Firebase** for authentication
- **Axios** for API calls

### Backend
- **Node.js** with Express.js
- **MySQL** database with mysql2 driver
- **CORS** enabled for cross-origin requests
- **External APIs**: Spoonacular & TheMealDB

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- Git

## 🛠️ Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/SanskarKurmi/meal-planner.git
cd meal-planner
```

### 2. Backend Setup
```bash
cd backend
npm install
```

### 3. Database Setup
1. Create a MySQL database named `meal_planner`
2. Run the SQL schema:
```bash
mysql -u your_username -p meal_planner < database/schema.sql
```

### 4. Environment Variables
Create a `.env` file in the `backend` directory:
```env
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASS=your_mysql_password
DB_NAME=meal_planner
PORT=5000
SPOONACULAR_API_KEY=your_spoonacular_api_key
```

### 5. Frontend Setup
```bash
cd ../client
npm install
```

### 6. Firebase Configuration
1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication (Email/Password)
3. Add your Firebase config to `client/src/services/firebase.js`

## 🚀 Running the Application

### Development Mode

1. **Start the Backend Server**:
```bash
cd backend
node server.js
```
Server will run on `http://localhost:5000`

2. **Start the Frontend** (in a new terminal):
```bash
cd client
npm start
```
App will open at `http://localhost:3000`

### Production Build

1. **Build the Frontend**:
```bash
cd client
npm run build
```

2. **Serve the Backend** (with frontend build):
```bash
cd backend
# Serve static files from ../client/build
npm start
```

## 📁 Project Structure

```
meal-planner/
├── backend/
│   ├── database/
│   │   └── schema.sql          # Database schema
│   ├── routes/
│   │   ├── users.js           # User management routes
│   │   ├── meals.js           # Meal CRUD operations
│   │   ├── recipes.js         # Recipe search & management
│   │   └── mealplans.js       # Meal planning routes
│   ├── db.js                  # Database connection
│   ├── server.js              # Express server setup
│   └── package.json
├── client/
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── pages/            # Route components
│   │   ├── context/          # React contexts (Auth, Theme)
│   │   ├── api/             # API service functions
│   │   ├── services/        # External service integrations
│   │   └── styles/          # CSS files
│   └── package.json
└── README.md
```

## 🔧 API Endpoints

### Users
- `POST /api/users/sync-firebase-user` - Sync Firebase user to database
- `GET /api/users/firebase/:firebase_uid` - Get user by Firebase UID

### Meals
- `GET /api/meals` - Get all meals
- `POST /api/meals` - Create new meal
- `PUT /api/meals/:id` - Update meal
- `DELETE /api/meals/:id` - Delete meal

### Recipes
- `GET /api/recipes/search?query=...` - Search recipes from external APIs
- `GET /api/recipes` - Get all recipes
- `POST /api/recipes` - Create new recipe
- `PUT /api/recipes/:id` - Update recipe
- `DELETE /api/recipes/:id` - Delete recipe

### Meal Plans
- `GET /api/mealplans/user/:firebase_uid` - Get user's meal plans
- `POST /api/mealplans` - Create new meal plan
- `PUT /api/mealplans/:id` - Update meal plan
- `DELETE /api/mealplans/:id` - Delete meal plan

## 🎨 Theming

The app supports both light and dark themes with CSS custom properties:

```css
/* Light Theme */
--bg-color: #f5f5f5;
--text-color: #333333;
--navbar-bg: linear-gradient(90deg, #43a047, #66bb6a);

/* Dark Theme */
--bg-color: #2e2e2e;
--text-color: #66bb6a;
--navbar-bg: linear-gradient(90deg, #1d3527, #355944);
```

## 🚀 Deployment

### Heroku Deployment
1. Create a Heroku app
2. Add MySQL addon (ClearDB or JawsDB)
3. Set environment variables in Heroku dashboard
4. Deploy backend to Heroku
5. Deploy frontend to Netlify/Vercel with environment variables

### Vercel/Netlify (Frontend)
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Add environment variables for API URLs

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Sanskar Kurmi**
- LinkedIn: [sanskarkurmi29](https://www.linkedin.com/in/sanskarkurmi29)
- GitHub: [SanskarKurmi](https://github.com/SanskarKurmi)
- HackerRank: [sanskarkurmi12](https://www.hackerrank.com/profile/sanskarkurmi12)

## 🙏 Acknowledgments

- [Spoonacular API](https://spoonacular.com/food-api) for recipe data
- [TheMealDB](https://www.themealdb.com/) for additional recipe sources
- [Firebase](https://firebase.google.com/) for authentication
- [React](https://reactjs.org/) and [Express](https://expressjs.com/) communities

---

⭐ Star this repository if you found it helpful!
