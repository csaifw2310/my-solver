# SOLVER - Deployment Guide

## Frontend Deployment

### Option 1: Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Build the project**
   ```bash
   cd client
   npm run build
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Set environment variable**
   - In Vercel Dashboard: Settings → Environment Variables
   - Add: `VITE_API_URL` = `https://your-backend-url/api/v1`

### Option 2: Netlify

1. **Build the project**
   ```bash
   cd client
   npm run build
   ```

2. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod --dir=dist
   ```

4. **Set environment variable**
   - Site settings → Build & deploy → Environment
   - Add: `VITE_API_URL` = `https://your-backend-url/api/v1`

### Option 3: AWS S3 + CloudFront

1. **Build**
   ```bash
   cd client
   npm run build
   ```

2. **Upload to S3**
   - Create S3 bucket
   - Upload contents of `dist` folder
   - Enable static website hosting

3. **Set CloudFront**
   - Create CloudFront distribution
   - Point to S3 bucket

## Backend Deployment

### Option 1: Render

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **On Render Dashboard**
   - Click "New" → "Web Service"
   - Connect GitHub repository
   - Select branch

3. **Configure**
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Region: Select closest to your users

4. **Environment Variables**
   - Add all variables from `.env`
   - Click "Deploy"

### Option 2: Railway

1. **Install Railway CLI**
   ```bash
   npm install -g railway
   ```

2. **Login and deploy**
   ```bash
   railway login
   cd server
   railway init
   railway up
   ```

3. **Set environment variables**
   ```bash
   railway variables
   ```

### Option 3: Heroku

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login**
   ```bash
   heroku login
   ```

3. **Create app**
   ```bash
   heroku create solver-api
   ```

4. **Set environment variables**
   ```bash
   heroku config:set MONGODB_URI=mongodb+srv://...
   heroku config:set EMAIL_USER=your-email@gmail.com
   # Add other variables similarly
   ```

5. **Deploy**
   ```bash
   git push heroku main
   ```

## Database Deployment

### MongoDB Atlas (Recommended)

1. **Create Free Account**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up

2. **Create Cluster**
   - Click "Create"
   - Select "Free Tier"
   - Choose region
   - Create

3. **Setup Database Access**
   - Security → Database Access
   - Add New Database User
   - Set username and password

4. **Setup Network Access**
   - Security → Network Access
   - Add current IP or allow all (0.0.0.0/0)

5. **Get Connection String**
   - Deployment → Drivers
   - Copy connection string
   - Replace `<username>` and `<password>`

6. **Use in Backend**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/solver_db
   ```

## Domain & SSL

### Get Free Domain
- [Freenom](https://www.freenom.com)
- [.tk, .ml, .ga, .cf domains]

### Custom Domain on Vercel
1. Update `package.json` in client:
   ```json
   "homepage": "https://yourdomain.com"
   ```

2. In Vercel Dashboard:
   - Project Settings → Domains
   - Add Domain

### SSL Certificate
- Vercel/Netlify/Render: Automatic
- AWS: Use AWS Certificate Manager

## Email Configuration for Production

### Gmail Setup
1. Enable 2-Factor Authentication
2. Create App Password: https://myaccount.google.com/apppasswords
3. Use app password in `EMAIL_PASSWORD`

### SendGrid (Better for Production)
1. Create account at [SendGrid](https://sendgrid.com)
2. Get API key
3. Update `server/src/config/email.js`:
   ```javascript
   const transporter = nodemailer.createTransport({
     host: 'smtp.sendgrid.net',
     port: 587,
     auth: {
       user: 'apikey',
       pass: process.env.SENDGRID_API_KEY,
     },
   });
   ```

## Performance Optimization

### Frontend
```bash
cd client
npm run build
```
Check output in `dist/` folder

### Backend
- Enable database indexing
- Use connection pooling
- Implement caching for static content

## Monitoring & Logging

### Vercel Dashboard
- Deployments, logs, and analytics built-in

### Render Dashboard
- Real-time logs
- Deployment history

### MongoDB Atlas
- Performance metrics
- Query analysis

## Continuous Deployment (CD)

### GitHub Actions

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy
on: [push]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Render
        run: |
          curl -X POST ${{ secrets.RENDER_DEPLOY_URL }}
```

## Checklist Before Going Live

- [ ] Environment variables are set in all platforms
- [ ] Database is production (not local)
- [ ] Email service is configured
- [ ] Frontend points to production backend URL
- [ ] SSL certificate is active
- [ ] Custom domain is set up
- [ ] CORS is configured for production domain
- [ ] Database backups are enabled
- [ ] Monitoring/logging is active
- [ ] Performance tested with load testing
- [ ] Security headers configured
- [ ] Rate limiting enabled

## Post-Deployment Monitoring

1. **Monitor Uptime**
   - Use [UptimeRobot](https://uptimerobot.com)
   - Set alerts for downtime

2. **Error Tracking**
   - Use [Sentry](https://sentry.io)
   - Get notified of errors

3. **Performance**
   - Use [New Relic](https://newrelic.com)
   - Monitor response times

## Rollback Plan

If deployment goes wrong:

```bash
# Vercel
vercel rollback

# Railway
railway down

# Heroku
heroku releases
heroku rollback v<version>
```

## Cost Estimates (Monthly)

- **Frontend (Vercel)**: Free - $20
- **Backend (Render/Railway)**: Free - $20
- **Database (MongoDB Atlas)**: Free - $9
- **Domain**: $10/year
- **Email (SendGrid)**: Free - $20
- **Total**: $0 - $70/month

---

For detailed setup guides, refer to individual platform documentation.
