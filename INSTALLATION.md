# SOLVER - Installation Guide

## Quick Start

### Step 1: Clone & Navigate
```bash
cd "sover the marketing agency"
```

### Step 2: Set Up Backend

```bash
cd server
npm install
cp .env.example .env
```

**Edit `.env` file with your values:**
```env
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/solver_db
PORT=5000
NODE_ENV=production
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
CLIENT_URL=http://localhost:5173
```

**Seed database:**
```bash
npm run seed
```

**Start backend:**
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Step 3: Set Up Frontend

Open a new terminal:
```bash
cd client
npm install
cp .env.example .env
```

**Frontend .env is usually fine as-is**

**Start frontend:**
```bash
npm run dev
```

Frontend will open at `http://localhost:5173`

## Troubleshooting

### "Cannot find module"
- Delete `node_modules` folder
- Run `npm install` again

### "Port 5000/5173 already in use"
- On Windows: `netstat -ano | findstr :5000`
- Kill the process: `taskkill /PID <PID> /F`

### "MongoDB connection failed"
- Check `MONGODB_URI` is correct
- Ensure your IP is whitelisted in MongoDB Atlas
- Try connecting with MongoDB Compass first

### "Email not sending"
- Gmail: Use [App Passwords](https://myaccount.google.com/apppasswords) instead of regular password
- Check `EMAIL_USER` and `EMAIL_PASSWORD` are correct

## Next Steps

1. **Customize content** - Edit services, portfolio, testimonials in MongoDB
2. **Add your branding** - Update logo, colors, and copy
3. **Configure email** - Set up your own email for notifications
4. **Deploy** - Follow deployment guide in README.md

## Environment Variables Reference

### Backend (.env)

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| MONGODB_URI | ✓ | - | MongoDB connection string |
| PORT | ✗ | 5000 | Server port |
| NODE_ENV | ✗ | production | Environment mode |
| EMAIL_SERVICE | ✗ | gmail | Email service provider |
| EMAIL_USER | ✓ | - | Email account username |
| EMAIL_PASSWORD | ✓ | - | Email account password |
| EMAIL_FROM | ✗ | noreply@solver.com | From email address |
| CLIENT_URL | ✓ | http://localhost:5173 | Frontend URL |
| API_VERSION | ✗ | v1 | API version prefix |

### Frontend (.env)

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| VITE_API_URL | ✗ | http://localhost:5000/api/v1 | Backend API URL |
| VITE_APP_NAME | ✗ | SOLVER | Application name |

## Database Seeding

The application comes with seed data for:
- 6 Services with icons and pricing
- 6 Portfolio projects with images
- 5 Testimonials with ratings

To seed:
```bash
cd server
npm run seed
```

To clear and reseed:
```bash
npm run seed
```

The script will:
1. Clear existing collections
2. Insert sample data
3. Show summary in console

## File Structure for Content Updates

### To add a new service:
```bash
POST http://localhost:5000/api/v1/services
Content-Type: application/json

{
  "title": "Service Name",
  "description": "Full description",
  "shortDescription": "Brief description",
  "icon": "emoji",
  "pricing": "From $1000",
  "features": ["Feature 1", "Feature 2"],
  "category": "marketing"
}
```

### To add a portfolio item:
```bash
POST http://localhost:5000/api/v1/portfolio
Content-Type: application/json

{
  "title": "Project Name",
  "description": "Project description",
  "image": "https://image-url.com/image.jpg",
  "link": "https://project-link.com",
  "category": "web",
  "client": "Client Name",
  "technologies": ["React", "Node.js"],
  "year": 2024,
  "featured": true
}
```

## Useful Tools

- **MongoDB Compass** - Visual MongoDB database manager
- **Postman** - API testing tool
- **VS Code REST Client** - Test APIs directly in editor
- **Thunder Client** - Built-in VS Code API client

## Getting Help

- Check the main README.md for detailed documentation
- Review error logs in terminal
- Verify all environment variables are set correctly
- Ensure MongoDB is running and accessible

Enjoy building with SOLVER! 🚀
