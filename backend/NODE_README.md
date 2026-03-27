# Express.js Backend

## Setup Instructions

### 1. Install Dependencies
```bash
cd c:\xampp\htdocs\backend
npm install
```

### 2. Environment Variables
The `.env` file is already configured with:
- `ADMIN_PASSWORD_HASH`: Password hash (converted from the old PHP hash)
- Database credentials
- Server port (3001)

### 3. Start the Server
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

Server will run on: `http://localhost:3001`

## API Endpoints

### POST /api/login
Login with password
```bash
curl -X POST http://localhost:3001/api/login \
  -H "Content-Type: application/json" \
  -d '{"password":"@Ankit@tce"}'
```

### GET /api/checkAuth
Check if user is logged in

### POST /api/logout
Logout current session

### GET /api/dashboard?event=wds_th
Get dashboard data (requires authentication)

## Key Changes from PHP
- **No more XAMPP needed** - Node.js handles everything
- **Better session management** - Using express-session
- **Cleaner code** - JavaScript instead of PHP
- **Type safety** - bcrypt handles password verification properly
- **Modern async/await** - Better than PHP's procedural style

## Frontend URL Updates
The frontend should now call:
- `http://localhost:3001/api/login` (was `http://localhost/backend/login.php`)
- `http://localhost:3001/api/checkAuth` (was `http://localhost/backend/checkAuth.php`)
- `http://localhost:3001/api/dashboard` (was `http://localhost/backend/api/dashboard.php`)

Already updated in `Login.jsx`.