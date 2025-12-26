# 🏅 Vibha Sports - Sports Court Booking System

A modern, full-stack sports court booking platform built with the MERN stack (MongoDB, Express.js, React, Node.js).

## ✨ Features

### User Features
- 🔐 **Authentication** - Secure login/signup with JWT
- 📅 **Court Booking** - Real-time slot availability and booking
- 💳 **Booking Management** - View, track, and cancel bookings
- 📧 **Email Notifications** - Automated booking confirmations
- 🎨 **Modern UI** - Beautiful, responsive design with Tailwind CSS
- 📊 **User Dashboard** - Personal booking history and stats

### Admin Features
- 👥 **User Management** - View and manage users
- 🏟️ **Court Management** - Add, edit, delete courts and pricing
- 📋 **Booking Management** - View all bookings, mark as completed
- 📈 **Analytics Dashboard** - Revenue, booking trends, and insights
- ⚡ **Bulk Actions** - Complete multiple bookings at once

## 🛠️ Tech Stack

### Frontend
- **React 19** - Latest React with hooks
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Recharts** - Beautiful data visualization
- **React Toastify** - Toast notifications
- **Lucide React** - Modern icon library

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Secure authentication
- **Nodemailer** - Email sending
- **CORS** - Cross-origin resource sharing

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd VIBHA-SPORTS-MAIN-main\ 2
```

2. **Set up the backend**
```bash
cd server
npm install

# Copy environment template and fill in your values
cp .env.example .env
# Edit .env with your MongoDB URI, JWT secret, etc.
```

3. **Set up the frontend**
```bash
cd ../client
npm install

# Create .env file
echo "VITE_BACKEND_API=http://localhost:3001" > .env
```

4. **Seed the database** (optional - adds sample data)
```bash
cd ../server
npm run seed
```

5. **Run the application**

In one terminal (backend):
```bash
cd server
npm run dev
```

In another terminal (frontend):
```bash
cd client
npm run dev
```

6. **Open in browser**
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

### Default Admin Credentials
- Email: `admin@vibhasports.com`
- Password: `admin123`

## 📦 Production Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions on deploying to:
- **Frontend**: Vercel
- **Backend**: Render
- **Database**: MongoDB Atlas

Quick deploy:
```bash
./prepare-deploy.sh
```

## 📁 Project Structure

```
VIBHA-SPORTS/
├── client/                 # Frontend React app
│   ├── src/
│   │   ├── admin/         # Admin dashboard
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   └── config/        # Configuration files
│   ├── public/            # Static assets
│   └── package.json
│
├── server/                # Backend API
│   ├── controllers/       # Route controllers
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── config/           # Database config
│   ├── utils/            # Helper functions
│   └── package.json
│
└── DEPLOYMENT.md         # Deployment guide
```

## 🔧 Environment Variables

### Backend (.env)
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
PORT=3001
NODE_ENV=development
```

### Frontend (.env)
```
VITE_BACKEND_API=http://localhost:3001
```

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login
- `GET /api/auth/checkUser` - Check if email exists

### Courts
- `GET /api/courts` - Get all courts
- `PUT /api/courts/:id/price` - Update court price (admin)

### Bookings
- `POST /api/bookings/createbooking` - Create booking
- `GET /api/bookings/user/:userId` - Get user's bookings
- `DELETE /api/bookings/:id` - Cancel booking

### Slots
- `GET /api/slots/available` - Get available time slots

### Admin
- `GET /api/admin/users` - Get all users
- `GET /api/admin/bookings` - Get all bookings
- `GET /api/admin/analytics` - Get analytics data
- `PUT /api/admin/bookings/:id` - Update booking status

## 🎨 Screenshots

*Add screenshots of your application here to impress your mentor!*

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Kadiri Venkata Balaji**

## 🙏 Acknowledgments

- Thanks to all the open-source libraries used in this project
- Special thanks to [Your Mentor's Name]

## 📞 Support

For issues and questions, please open an issue on GitHub.

---

**Made with ❤️ for sports enthusiasts**
