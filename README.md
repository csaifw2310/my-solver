# SOLVER - Marketing Agency MERN Stack

A production-ready full-stack marketing agency website built with React, Vite, Node.js, Express, MongoDB, and TailwindCSS.

## 🚀 Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Helmet** - SEO meta tags
- **Lucide React** - Icon library

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM
- **Nodemailer** - Email service
- **CORS** - Cross-origin support

## 📁 Project Structure

```
sover-the-marketing-agency/
├── client/                          # React + Vite frontend
│   ├── public/                     # Static assets
│   ├── src/
│   │   ├── components/             # Reusable components (Button, Card, Navbar, Footer)
│   │   ├── pages/                  # Page components (Home, Services, Portfolio, Contact)
│   │   ├── sections/               # Homepage sections
│   │   ├── hooks/                  # Custom React hooks (useApi, useServices, etc.)
│   │   ├── utils/                  # Utility functions
│   │   ├── styles/                 # Global CSS and TailwindCSS
│   │   ├── App.jsx                 # Main app component
│   │   └── main.jsx                # Entry point
│   ├── index.html                  # HTML template
│   ├── vite.config.js              # Vite configuration
│   ├── tailwind.config.js          # TailwindCSS configuration
│   ├── postcss.config.js           # PostCSS configuration
│   ├── .env.example                # Environment variables example
│   └── package.json
│
└── server/                          # Express.js backend
    ├── src/
    │   ├── config/                 # Database and email configuration
    │   │   ├── database.js         # MongoDB connection
    │   │   └── email.js            # Nodemailer setup
    │   ├── models/                 # Mongoose models
    │   │   ├── Contact.js
    │   │   ├── Newsletter.js
    │   │   ├── Service.js
    │   │   ├── Portfolio.js
    │   │   └── Testimonial.js
    │   ├── controllers/            # Business logic
    │   │   ├── contactController.js
    │   │   ├── newsletterController.js
    │   │   ├── serviceController.js
    │   │   ├── portfolioController.js
    │   │   └── testimonialController.js
    │   ├── routes/                 # API routes
    │   │   ├── contactRoutes.js
    │   │   ├── newsletterRoutes.js
    │   │   ├── serviceRoutes.js
    │   │   ├── portfolioRoutes.js
    │   │   └── testimonialRoutes.js
    │   ├── middlewares/            # Custom middlewares
    │   │   ├── errorHandler.js
    │   │   └── requestLogger.js
    │   ├── utils/                  # Utility files
    │   │   └── seedData.js         # Database seeding script
    │   ├── app.js                  # Express app configuration
    │   └── server.js               # Server entry point
    ├── .env.example                # Environment variables example
    └── package.json
```

## 📋 API Endpoints

### Contact API
- `POST /api/v1/contact` - Submit contact form
- `GET /api/v1/contact` - Get all contacts (admin)
- `GET /api/v1/contact/:id` - Get specific contact (admin)
- `DELETE /api/v1/contact/:id` - Delete contact (admin)

### Newsletter API
- `POST /api/v1/newsletter/subscribe` - Subscribe to newsletter
- `POST /api/v1/newsletter/unsubscribe` - Unsubscribe from newsletter
- `GET /api/v1/newsletter` - Get all subscribers (admin)

### Services API
- `GET /api/v1/services` - Get all services
- `GET /api/v1/services/:id` - Get specific service
- `POST /api/v1/services` - Create service (admin)
- `PUT /api/v1/services/:id` - Update service (admin)
- `DELETE /api/v1/services/:id` - Delete service (admin)

### Portfolio API
- `GET /api/v1/portfolio` - Get all portfolio items
- `GET /api/v1/portfolio/:id` - Get specific portfolio item
- `POST /api/v1/portfolio` - Create portfolio item (admin)
- `PUT /api/v1/portfolio/:id` - Update portfolio item (admin)
- `DELETE /api/v1/portfolio/:id` - Delete portfolio item (admin)

### Testimonials API
- `GET /api/v1/testimonials` - Get all testimonials
- `GET /api/v1/testimonials/:id` - Get specific testimonial
- `POST /api/v1/testimonials` - Create testimonial (admin)
- `PUT /api/v1/testimonials/:id` - Update testimonial (admin)
- `DELETE /api/v1/testimonials/:id` - Delete testimonial (admin)

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to server directory**
   ```bash
   cd server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/solver_db
   PORT=5000
   NODE_ENV=production
   EMAIL_SERVICE=gmail
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-password
   EMAIL_FROM=noreply@solver.com
   CLIENT_URL=http://localhost:5173
   API_VERSION=v1
   ```

5. **Seed database with sample data**
   ```bash
   npm run seed
   ```

6. **Start development server**
   ```bash
   npm run dev
   ```

### Frontend Setup

1. **Navigate to client directory**
   ```bash
   cd client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables**
   ```env
   VITE_API_URL=http://localhost:5000/api/v1
   VITE_APP_NAME=SOLVER
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

The frontend will open at `http://localhost:5173`

## 📝 Features

### Frontend
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Dynamic content from API
- ✅ Contact form with validation
- ✅ Newsletter subscription
- ✅ Services filtering by category
- ✅ Portfolio filtering by category
- ✅ SEO meta tags (Helmet)
- ✅ Smooth animations and transitions
- ✅ TailwindCSS reusable components

### Backend
- ✅ RESTful API with versioning
- ✅ MongoDB with Mongoose ODM
- ✅ Email notifications (Nodemailer)
- ✅ Error handling middleware
- ✅ Request logging
- ✅ CORS enabled
- ✅ Environment variable support
- ✅ Async/await patterns
- ✅ Data validation

## 🌐 Production Deployment

### Build Frontend
```bash
cd client
npm run build
```

### Deploy Frontend
- **Vercel** (recommended)
  ```bash
  npm install -g vercel
  vercel
  ```
- **Netlify**
  ```bash
  npm install -g netlify-cli
  netlify deploy --prod --dir=dist
  ```

### Deploy Backend
- **Render**
  - Connect GitHub repository
  - Set environment variables
  - Deploy

- **Railway**
  - Connect GitHub repository
  - Set environment variables
  - Deploy

- **Heroku**
  ```bash
  heroku login
  heroku create solver-api
  git push heroku main
  ```

### MongoDB Setup
- Create free account on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create cluster
- Add IP whitelist
- Get connection string
- Add to `.env` as `MONGODB_URI`

## 📧 Email Configuration (Gmail)

1. Enable 2-factor authentication on your Gmail account
2. Generate an [App Password](https://myaccount.google.com/apppasswords)
3. Use the app password in `EMAIL_PASSWORD` environment variable

## 🔧 Development Commands

### Frontend
```bash
npm run dev       # Start dev server
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

### Backend
```bash
npm run dev       # Start with nodemon
npm start         # Start server
npm run seed      # Seed database
```

## 📚 Best Practices Implemented

1. **Clean Code**
   - Modular component structure
   - Separation of concerns
   - DRY principles

2. **Performance**
   - Code splitting
   - Lazy loading
   - Optimized images
   - Minified CSS/JS

3. **Security**
   - Environment variables
   - Input validation
   - CORS protection
   - Error handling

4. **SEO**
   - Meta tags
   - Semantic HTML
   - Mobile responsive
   - Fast load times

5. **Scalability**
   - Modular architecture
   - Reusable components
   - API versioning
   - Database indexing

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB URI is correct
- Check IP whitelist in MongoDB Atlas
- Verify database name matches

### Email Not Sending
- Check Gmail app password is correct
- Enable "Less secure app access" if not using app password
- Verify EMAIL_USER and EMAIL_PASSWORD

### CORS Error
- Check CLIENT_URL matches frontend domain
- Verify API_URL in frontend .env

### Port Already in Use
- Frontend: `kill-port 5173`
- Backend: `kill-port 5000`

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 👤 Author

SOLVER Marketing Agency

## 📞 Support

For support, email: hello@solver.com

---

Built with ❤️ using MERN stack
# my-solver
