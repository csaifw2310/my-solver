# SOLVER - Quick Reference Guide

## 🚀 Getting Started (5 Minutes)

### Windows
```bash
setup.bat
```

### Mac/Linux
```bash
bash setup.sh
```

### Manual
```bash
cd server && npm install && npm run dev
cd client && npm install && npm run dev
```

## 📌 Important URLs

| Service | URL | Port |
|---------|-----|------|
| Frontend | http://localhost:5173 | 5173 |
| Backend | http://localhost:5000 | 5000 |
| API Docs | http://localhost:5000 | 5000 |
| MongoDB | Your cluster | - |

## 🔑 Key Environment Variables

### Backend
- `MONGODB_URI` - Your MongoDB connection string
- `EMAIL_USER` - Gmail address
- `EMAIL_PASSWORD` - Gmail app password

### Frontend
- `VITE_API_URL` - Backend API URL

## 📁 Where to Make Changes

| What | Where |
|------|-------|
| Add new page | `client/src/pages/` |
| Add service data | MongoDB or POST `/api/v1/services` |
| Add portfolio project | MongoDB or POST `/api/v1/portfolio` |
| Change colors | `client/tailwind.config.js` |
| Edit logo/nav | `client/src/components/Navbar.jsx` |
| Edit footer | `client/src/components/Footer.jsx` |
| Add new component | `client/src/components/` |

## 🔄 Common Commands

```bash
# Backend
npm run dev       # Start dev server
npm run seed      # Load sample data
npm start         # Production start

# Frontend
npm run dev       # Start dev server
npm run build     # Build for production
npm run preview   # Preview build locally
```

## 📊 API Quick Reference

```bash
# Get all services
curl http://localhost:5000/api/v1/services

# Get services by category
curl http://localhost:5000/api/v1/services?category=marketing

# Get portfolio
curl http://localhost:5000/api/v1/portfolio

# Get portfolio by category
curl http://localhost:5000/api/v1/portfolio?category=web

# Get testimonials
curl http://localhost:5000/api/v1/testimonials

# Create contact
curl -X POST http://localhost:5000/api/v1/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John",
    "email": "john@example.com",
    "subject": "Test",
    "message": "Testing"
  }'

# Subscribe to newsletter
curl -X POST http://localhost:5000/api/v1/newsletter/subscribe \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com"}'
```

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Port in use | Kill process or change PORT in .env |
| MongoDB error | Check connection string and IP whitelist |
| Email not sending | Check Gmail app password setup |
| CORS error | Verify CLIENT_URL in backend .env |
| Dependencies missing | Run `npm install` again |
| Frontend blank page | Check browser console for errors |

## 🔐 Security Checklist

- [ ] Don't commit .env files
- [ ] Use app passwords (Gmail)
- [ ] Enable MongoDB IP whitelist
- [ ] Use HTTPS in production
- [ ] Set NODE_ENV to production
- [ ] Hide admin endpoints
- [ ] Validate all user input
- [ ] Use rate limiting

## 📦 File Size Reference

| Component | Size |
|-----------|------|
| Frontend build | ~150KB |
| Backend | ~50KB |
| Node modules | ~500MB (not deployed) |

## 🎨 Styling

### Add new color
Edit `client/tailwind.config.js`:
```javascript
colors: {
  myColor: '#YOURCOLOR',
}
```

### Global style
Add to `client/src/styles/index.css`:
```css
.my-class {
  @apply px-4 py-2 bg-blue-500;
}
```

## 🔌 Custom Hook Usage

```javascript
import { useServices } from '../hooks/useApi';

const { getServices, loading, error } = useServices();

// In useEffect
useEffect(() => {
  const fetch = async () => {
    const services = await getServices();
  };
  fetch();
}, []);
```

## 📧 Email Configuration

### Gmail (Gmail App Password Required)
1. Enable 2FA
2. Create [App Password](https://myaccount.google.com/apppasswords)
3. Use in EMAIL_PASSWORD

### SendGrid (For Production)
1. Create account
2. Get API key
3. Update config in `server/src/config/email.js`

## 📱 Responsive Breakpoints

```javascript
// Tailwind breakpoints
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

## 🚀 Deployment Quick Links

- **Frontend**: https://vercel.com/new
- **Backend**: https://dashboard.render.com
- **Database**: https://www.mongodb.com/cloud/atlas
- **Domain**: https://www.freenom.com

## 💾 Database Backup

### MongoDB Atlas
- Automatic daily backups
- Manual backup anytime from Dashboard

### Local Backup
```bash
mongodump --uri="YOUR_CONNECTION_STRING" --out=backup
```

## 📞 Support

- Frontend issues → Check browser console
- Backend issues → Check terminal logs
- Database issues → Check MongoDB Atlas

## ✅ Pre-Deployment Checklist

- [ ] Updated server .env
- [ ] Updated client .env
- [ ] Database seeded
- [ ] Email configured
- [ ] Frontend builds without errors
- [ ] Backend runs without errors
- [ ] All pages accessible
- [ ] Contact form works
- [ ] Newsletter signup works
- [ ] API endpoints tested

## 🎯 Next Learning Steps

1. Learn MongoDB aggregation
2. Add authentication (JWT)
3. Implement caching (Redis)
4. Add image upload
5. Implement search
6. Add analytics
7. Setup automated tests
8. Implement CI/CD

## 📚 Documentation Quick Links

- [README.md](./README.md) - Full documentation
- [INSTALLATION.md](./INSTALLATION.md) - Setup guide
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deploy guide
- [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) - API reference
- [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) - Complete summary

---

**Last Updated**: 2024
**Version**: 1.0.0
**Status**: Production Ready ✅
