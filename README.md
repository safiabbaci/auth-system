# Login System - Authentication System

A secure authentication system with email verification and password reset functionality built with Node.js and Express.

## Features

- **User Registration**: Sign up with name, email, and password
- **User Login**: Secure login with JWT token authentication
- **Password Reset**: Email-based password reset with expiring tokens
- **Input Validation**: Email format and password strength validation
- **Secure Password Hashing**: Using bcrypt for password security
- **Error Handling**: Comprehensive error handling with meaningful messages

## Security Features

✅ Password strength validation (minimum 8 characters)
✅ Email format validation
✅ bcrypt password hashing with salt rounds
✅ JWT token-based authentication with 1-hour expiry
✅ Reset token expiry (15 minutes)
✅ SQL injection prevention using parameterized queries
✅ Proper CORS configuration
✅ Error messages don't expose sensitive information

## Project Structure

```
Login-System/
├── server/
│   ├── config/
│   │   └── db.js              # Database connection pool
│   ├── controllers/
│   │   └── authController.js  # Authentication logic
│   ├── middleware/
│   │   └── verifyToken.js     # JWT verification
│   ├── models/
│   │   └── userModel.js       # User database operations
│   ├── routes/
│   │   └── authRoutes.js      # Auth API routes
│   ├── utils/
│   │   └── sendEmail.js       # Email sending utility
│   ├── node_modules/          # Node packages
│   ├── .env                   # Environment variables
│   ├── server.js              # Express server setup
│   ├── package-lock.json      # Dependencies
│   ├── .gitignore             # Didn't add to Github
│   └── package.json           # Dependencies
├── client/
│   ├── js/
│   │   ├── api.js             # API client
│   │   ├── auth.js            # Auth utilities
│   │   ├── login.js           # Login logic
│   │   ├── signup.js          # Signup logic
│   │   ├── forgot.js          # Forgot password logic
│   │   ├── reset.js           # Reset password logic
│   │   ├── dashboard.js       # Dashboard logic
│   │   ├── loader.js          # Loader logic
│   │   ├── theme.js           # Theme logic
│   │   ├── toast.js           # Toast logic
│   │   └── validation.js      # Frontend validation
│   ├── css/                   # Styling
│   │   ├── animation.css      # Animation style 
│   │   ├── auth.css           # Auth style
│   │   ├── dashboard.css      # Dashboard style
│   │   ├── responsive.css     # Responsivestyle
│   │   ├── style.css          # Style
│   │   └── toast.css          # toast style
│   ├── login.html             # Login page
│   ├── signup.html            # Signup page
│   ├── forgot-password.html   # Forgot password page
│   ├── dashboard.html         # Dashboard page 
│   ├── index.html             # Landing Page 
│   └── reset-password.html    # Reset password page
└── database.sql               # Database schema
```

## Setup Instructions

### Backend Setup

1. **Install dependencies**:
   ```bash
   cd server
   npm install
   ```

2. **Configure environment variables**:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your settings:
   ```
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=login_system
   JWT_SECRET=your-secure-secret-key
   FRONTEND_URL=http://localhost:5500
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   ```

3. **Setup Database**:
   ```bash
   mysql -u root -p
   mysql> source database.sql
   ```

4. **Start the server**:
   ```bash
   npm start
   # Or with nodemon for development
   npm run dev
   ```

The server will run on `http://localhost:5000`

### Frontend Setup

1. **Serve the client directory**:
   ```bash
   # Using Python
   python -m http.server 5500

   # Or using Node.js http-server
   npx http-server client -p 5500
   ```

The frontend will run on `http://localhost:5500`

## API Endpoints

### Authentication Routes

**POST** `/api/auth/signup`
- Register a new user
- Body: `{ name, email, password }`

**POST** `/api/auth/login`
- Login user and return JWT token
- Body: `{ email, password }`
- Returns: `{ token, user }`

**POST** `/api/auth/forgot-password`
- Request password reset email
- Body: `{ email }`

**POST** `/api/auth/reset-password/:token`
- Reset password with token
- Body: `{ password }`
- Params: `{ token }`

**GET** `/api/auth/profile` (Protected)
- Get current user profile
- Headers: `Authorization: Bearer <token>`

**GET** `/api/auth/dashboard` (Protected)
- Test protected route
- Headers: `Authorization: Bearer <token>`

## Database Schema

The system uses MySQL with the following user table:

```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    reset_token VARCHAR(255),
    reset_token_expiry DATETIME,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Dependencies

### Backend
- **express**: Web framework
- **bcrypt**: Password hashing
- **jsonwebtoken**: JWT token management
- **mysql2/promise**: MySQL database driver
- **dotenv**: Environment variable management
- **cors**: CORS middleware
- **nodemon**: Development auto-reload

### Frontend
- Vanilla JavaScript (no dependencies)

## Environment Variables

Required environment variables in `.env`:

| Variable | Description |
|----------|-------------|
| PORT | Server port (default: 5000) |
| DB_HOST | Database host |
| DB_USER | Database user |
| DB_PASSWORD | Database password |
| DB_NAME | Database name |
| JWT_SECRET | Secret key for JWT signing |
| FRONTEND_URL | Frontend URL for reset links |
| EMAIL_USER | Gmail for sending emails |
| EMAIL_PASS | Gmail app password |

## Email Configuration

To enable email sending:
1. Use Gmail with an App Password (not your regular password)
2. Set EMAIL_USER and EMAIL_PASS in `.env`
3. Enable Less Secure Apps or use App Passwords

## Common Issues & Solutions

**Issue: Database connection error**
- Ensure MySQL is running
- Check DB credentials in .env
- Verify database exists: `CREATE DATABASE login_system;`

**Issue: CORS errors**
- Verify FRONTEND_URL matches your client URL
- Check both frontend and backend are running
- Clear browser cache

**Issue: Email not sending**
- Verify Gmail app password (not regular password)
- Check EMAIL_USER and EMAIL_PASS in .env
- Ensure "Less Secure Apps" is enabled

**Issue: Token verification fails**
- Ensure JWT_SECRET is the same on all instances
- Check token expiry hasn't exceeded
- Verify token format: "Bearer <token>"

## Development

Run the server with auto-reload:
```bash
npm run dev
```

Check logs for debugging:
```bash
# On Linux/Mac
tail -f server.log

# On Windows
Get-Content server.log -Tail 10
```


## License

MIT License - Feel free to use this project for learning and personal projects.

## Support

For issues or questions:
1. Check the Common Issues section above
2. Review error logs carefully
3. Verify all environment variables are set correctly
4. Ensure database is running and accessible

Created by: Safiullah Abbasi
Email: safiabbasi402@gmail.com
LinkedIn: https://www.linkedin.com/in/safiabbasi/

---

**Last Updated**: 2026
**Version**: 1.0.0
