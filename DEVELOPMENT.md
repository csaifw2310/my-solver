# SOLVER - Development Guide

## Project Overview

SOLVER is a full-stack MERN application for marketing agencies. It demonstrates best practices in modern web development.

## Tech Stack Overview

### Frontend
- **React 18** with Hooks
- **Vite** for lightning-fast dev experience
- **TailwindCSS** for utility-first styling
- **React Router v6** for navigation
- **Axios** for API calls
- **React Helmet** for SEO

### Backend
- **Express.js** - Web framework
- **MongoDB + Mongoose** - Data persistence
- **Nodemailer** - Email service
- **ES6 Modules** - Modern JavaScript

## Development Workflow

### 1. Adding a New Page

1. Create component in `client/src/pages/`
```jsx
// client/src/pages/NewPage.jsx
import { Helmet } from 'react-helmet-async';

export const NewPage = () => {
  return (
    <>
      <Helmet>
        <title>New Page - SOLVER</title>
        <meta name="description" content="Description here" />
      </Helmet>
      {/* Page content */}
    </>
  );
};
```

2. Add route to `client/src/App.jsx`
```jsx
<Route path="/new-page" element={<NewPage />} />
```

3. Update navigation in `client/src/components/Navbar.jsx`

### 2. Adding a New API Endpoint

1. Create model in `server/src/models/`
```javascript
// server/src/models/NewModel.js
import mongoose from 'mongoose';

const newSchema = new mongoose.Schema({
  field1: String,
  field2: String,
}, { timestamps: true });

export default mongoose.model('NewModel', newSchema);
```

2. Create controller in `server/src/controllers/`
```javascript
// server/src/controllers/newController.js
import NewModel from '../models/NewModel.js';

export const getAll = async (req, res) => {
  try {
    const items = await NewModel.find();
    res.json({ success: true, data: items });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
```

3. Create routes in `server/src/routes/`
```javascript
// server/src/routes/newRoutes.js
import express from 'express';
import { getAll } from '../controllers/newController.js';

const router = express.Router();
router.get('/', getAll);
export default router;
```

4. Register route in `server/src/app.js`
```javascript
import newRoutes from './routes/newRoutes.js';
app.use(`${apiPrefix}/new-endpoint`, newRoutes);
```

### 3. Creating a Custom Hook

```javascript
// client/src/hooks/useNewFeature.js
import { useCallback, useState } from 'react';
import { useApi } from './useApi.js';

export const useNewFeature = () => {
  const { request, loading, error } = useApi();
  const [data, setData] = useState(null);

  const fetch = useCallback(async () => {
    try {
      const response = await request('GET', '/endpoint');
      setData(response.data);
    } catch (err) {
      throw err;
    }
  }, [request]);

  return { fetch, data, loading, error };
};
```

## Code Standards

### Frontend

**Component Structure**
```jsx
import { useState } from 'react';
import './Component.css'; // if needed

export const Component = ({ prop1, prop2 }) => {
  const [state, setState] = useState('');

  const handleClick = () => {
    setState('new value');
  };

  return (
    <div className="component">
      {/* JSX */}
    </div>
  );
};
```

**Naming Conventions**
- Components: PascalCase (Button, ServiceCard)
- Hooks: useCamelCase (useApi, useServices)
- Files: Same as export (Button.jsx, useApi.js)
- CSS Classes: kebab-case (btn-primary, service-card)

### Backend

**Controller Structure**
```javascript
export const endpointName = async (req, res) => {
  try {
    // Validate input
    if (!req.body.field) {
      return res.status(400).json({ success: false, message: 'Required' });
    }

    // Process
    const result = await Model.create(req.body);

    // Respond
    res.status(201).json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
```

**Naming Conventions**
- Routes: kebab-case (/get-users, /create-post)
- Collections: PascalCase (User, Contact)
- Fields: camelCase (firstName, createdAt)

## Testing Locally

### API Testing with Postman

1. Import collection or create new
2. Set base URL: `http://localhost:5000/api/v1`
3. Test endpoints:

```
GET /contact
POST /contact
{
  "name": "John",
  "email": "john@example.com",
  "subject": "Test",
  "message": "Testing the API"
}
```

### Debugging Frontend

1. Use React DevTools browser extension
2. Use Vite DevTools
3. Check browser console for errors
4. Use `console.log()` for debugging

### Debugging Backend

1. Add `console.log()` statements
2. Use `npm run dev` for auto-restart with nodemon
3. Use VS Code debugger:
   ```javascript
   // Add debugger statement
   debugger;
   ```

## Common Tasks

### Update Service Data

```javascript
// Direct in MongoDB
db.services.updateOne(
  { _id: ObjectId("...") },
  { $set: { pricing: "New price" } }
)

// Via API
PUT /api/v1/services/:id
{
  "pricing": "New price"
}
```

### Add Newsletter Subscriber

```javascript
POST /api/v1/newsletter/subscribe
{
  "email": "user@example.com"
}
```

### Get Services with Filtering

```javascript
// Get all
GET /api/v1/services

// Filter by category
GET /api/v1/services?category=marketing

// Multiple filters possible via frontend hooks
```

## Performance Tips

### Frontend
1. Use React.memo for expensive components
2. Implement lazy loading for routes
3. Optimize images
4. Cache API responses
5. Minimize bundle size

### Backend
1. Add database indexes
2. Use pagination for large datasets
3. Cache frequent queries
4. Implement rate limiting
5. Compress responses with gzip

## Security Best Practices

### Frontend
- Never commit `.env` files
- Validate all user input
- Sanitize user data before display
- Use HTTPS in production

### Backend
- Never log sensitive data
- Validate all requests
- Use rate limiting
- Implement CORS properly
- Use environment variables for secrets

## Debugging Common Issues

### "CORS Error"
```javascript
// In server/src/app.js
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
```

### "MongoDB Connection Error"
- Check connection string
- Verify IP whitelist
- Check network connectivity

### "Email Not Sending"
- Check email credentials
- Verify SMTP settings
- Check email logs

## Browser DevTools Tips

### Network Tab
- Monitor API calls
- Check response times
- Debug failed requests

### Console Tab
- Check for JavaScript errors
- View logged data
- Test code snippets

### Elements Tab
- Inspect component styles
- Debug layout issues
- Check HTML structure

## Useful Extensions

### Chrome/Edge
- React DevTools
- Redux DevTools (if using Redux)
- Postman
- JSON Formatter

### VS Code
- ES7+ React Snippets
- MongoDB for VS Code
- REST Client
- Thunder Client

## Version Control

### Branch Strategy
```bash
main          # Production
├── develop   # Development
└── feature/* # Features
```

### Commit Messages
```
feat: Add new feature
fix: Fix bug
docs: Update documentation
style: Format code
refactor: Refactor code
test: Add tests
chore: Update dependencies
```

## Documentation Standards

### Inline Comments
```javascript
// Complex logic explanation
// Keep it brief and clear
```

### Function Documentation
```javascript
/**
 * Fetches user data from API
 * @param {string} userId - The user ID
 * @returns {Promise} User data
 */
const fetchUser = async (userId) => { ... };
```

---

Happy developing! 🚀
