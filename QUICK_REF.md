# Quick Reference Guide

Fast lookup for common tasks and information.

## 🚀 Command Cheatsheet

### Backend

```bash
# Development with hot reload
cd backend && npm run dev

# Production
cd backend && npm start

# Install dependencies
npm install

# MongoDB connection string
MONGODB_URI=mongodb://localhost:27017/vet-chatbot

# Gemini API test
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"sessionId":"test","message":"What should I feed my dog?","context":{}}'
```

### Frontend

```bash
# Development
cd frontend && npm start

# Production build
npm run build

# Build size analysis
npm run build -- --stats
```

### Docker

```bash
# Start MongoDB
docker-compose up mongodb

# Build backend image
docker build -t vet-chatbot-backend ./backend

# Run backend container
docker run -e MONGODB_URI=... -e GEMINI_API_KEY=... -p 5000:5000 vet-chatbot-backend
```

## 📁 File Structure Quick Ref

| Path | Purpose |
|------|---------|
| `backend/src/config/` | Database, Gemini, env setup |
| `backend/src/models/` | MongoDB schemas |
| `backend/src/services/` | Business logic |
| `backend/src/controllers/` | HTTP handlers |
| `backend/src/routes/` | API endpoints |
| `frontend/src/components/` | React UI components |
| `frontend/src/hooks/` | Custom hooks |
| `frontend/src/services/` | API client, session mgmt |
| `sdk/chatbot.js` | Embeddable loader script |

## 🔑 Environment Variables

### Required

```env
# Backend
MONGODB_URI=mongodb://localhost:27017/vet-chatbot
GEMINI_API_KEY=your-api-key-here

# Frontend (optional)
REACT_APP_API_URL=http://localhost:5000/api
```

### Optional

```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

## 🌐 API Endpoints

### Chat

```
POST /api/chat
Request:  { sessionId, message, context }
Response: { success, reply, metadata, sessionId }
```

### Appointments

```
POST /api/appointments
Request:  { sessionId, ownerName, petName, phone, dateTime }
Response: { success, appointmentId, message }
```

### Health

```
GET /health
Response: { status, timestamp }
```

## 📊 Key Files Reference

### Backend Services

| Service | File | Purpose |
|---------|------|---------|
| Chat | `chatService.js` | Orchestrates chat flow |
| Gemini | `geminiService.js` | AI API integration |
| Appointment | `appointmentService.js` | Booking state machine |
| Conversation | `conversationService.js` | DB operations |

### Frontend Components

| Component | File | Purpose |
|-----------|------|---------|
| Widget | `ChatWidget/` | Main container |
| Window | `ChatWindow/` | Expanded chat |
| Messages | `MessageList/` | History display |
| Bubble | `MessageBubble/` | Individual message |
| Input | `MessageInput/` | User input field |

## 🎨 Key Styles

```css
/* Primary blue */
#007bff

/* Dark blue */
#0056b3

/* Light gray background */
#f9f9f9

/* Desktop breakpoint */
@media (min-width: 768px) { }
```

## 🔄 Data Models

### Message Object

```javascript
{
  role: 'user' | 'bot',
  content: String,
  timestamp: Date,
  metadata: {
    intent: String,
    step: String
  }
}
```

### Conversation Document

```javascript
{
  sessionId: String,
  messages: [Message],
  context: {
    userId, userName, petName, source
  },
  createdAt, updatedAt
}
```

### Appointment Document

```javascript
{
  sessionId: String,
  ownerName, petName, phone, dateTime,
  status: 'pending' | 'confirmed',
  createdAt, updatedAt
}
```

## 🧠 Booking State Machine

```
ask_owner_name
    ↓
ask_pet_name
    ↓
ask_phone
    ↓
ask_datetime
    ↓
confirm
    ↓
booked
```

## 🎯 Intent Patterns

| Intent | Patterns |
|--------|----------|
| booking | "book appointment", "schedule visit", "want appointment" |
| general | everything else |

## 🚨 Common Errors & Fixes

| Error | Fix |
|-------|-----|
| ECONNREFUSED 27017 | Start MongoDB: `mongod` |
| GEMINI_API_KEY missing | Add to backend/.env |
| CORS error | Check FRONTEND_URL in backend |
| API 404 | Verify endpoint URL and backend running |
| Slow responses | Check Gemini API quota |

## 📈 MongoDB Queries

```javascript
// Find all conversations
db.conversations.find({})

// Find by session
db.conversations.findOne({ sessionId: "uuid" })

// Find all appointments
db.appointments.find({})

// Find recent appointments
db.appointments.find({ createdAt: { $gte: new Date("2026-01-01") } })

// Count appointments by status
db.appointments.aggregate([
  { $group: { _id: "$status", count: { $sum: 1 } } }
])
```

## 🔌 HTTP Headers

### POST Request

```
Content-Type: application/json
```

### CORS Response (Backend)

```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST
Access-Control-Allow-Headers: Content-Type
```

## 🎓 Architecture Layers

```
┌─────────────────┐
│   SDK Loader    │  (Vanilla JS)
├─────────────────┤
│   React UI      │  (Components + Hooks)
├─────────────────┤
│  API Client     │  (HTTP calls)
├─────────────────┤
│   Express APIs  │  (REST endpoints)
├─────────────────┤
│   Services      │  (Business logic)
├─────────────────┤
│    Models       │  (Data schemas)
├─────────────────┤
│   MongoDB       │  (Persistence)
└─────────────────┘
```

## 🚀 Deployment Checklist

- [ ] `.env` configured
- [ ] MongoDB connection verified
- [ ] Gemini API key active
- [ ] Backend running on correct port
- [ ] Frontend build created
- [ ] SDK accessible at correct URL
- [ ] CORS configured
- [ ] API endpoints tested
- [ ] Chat flow tested
- [ ] Booking flow tested
- [ ] Error handling verified
- [ ] Mobile responsive tested

## 📞 Getting Help

1. Check relevant README.md
2. Review ARCHITECTURE.md
3. Check INTEGRATION.md for setup issues
4. Search issue tracker
5. Review code comments
6. Check GitHub discussions

## 🎨 Customization Quick Wins

### Change button color

Edit: `frontend/src/components/ChatWidget/ChatWidget.css`

### Change bot greeting

Edit: `frontend/src/components/MessageList/MessageList.js` (empty state)

### Change AI behavior

Edit: `backend/src/utils/constants.js` (VETERINARY_SYSTEM_PROMPT)

### Change widget position

Edit: `sdk/chatbot.js` (iframe style properties)

## 📊 Performance Tips

- Use React DevTools profiler
- Check network requests in DevTools
- Monitor MongoDB query performance
- Set up error tracking (Sentry)
- Use CDN for static assets
- Enable gzip compression
- Cache API responses (client-side)

## 🔐 Security Checklist

- [ ] API keys in .env only
- [ ] HTTPS in production
- [ ] Input validation on backend
- [ ] SQL injection protection (N/A - using Mongoose)
- [ ] XSS protection (React handles this)
- [ ] CORS properly configured
- [ ] Rate limiting considered
- [ ] Data retention policy
- [ ] Privacy policy visible

## 📝 Documentation Structure

```
vet-chatbot-sdk/
├── README.md           # Main overview
├── ARCHITECTURE.md     # Design decisions
├── INTEGRATION.md      # How to embed
├── QUICK_REF.md       # This file
├── backend/README.md   # Backend docs
└── frontend/README.md  # Frontend docs
```

## 🔗 Important Links

- [Google Gemini API](https://ai.google.dev/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [Express.js](https://expressjs.com/)
- [React](https://react.dev)
- [Mongoose](https://mongoosejs.com/)

## ⏱️ Typical Development Workflow

1. Make changes to backend service
2. Backend auto-reloads (with nodemon)
3. Make changes to React component
4. Frontend hot-reloads
5. Test in browser
6. Verify API with curl if needed
7. Check MongoDB for persisted data
8. Commit when working

## 🎯 Next After Setup

1. Get Gemini API key
2. Setup MongoDB connection
3. Run backend: `npm run dev`
4. Run frontend: `npm start`
5. Test at http://localhost:3000
6. Try booking flow
7. Check MongoDB for saved data
8. Deploy when ready

---

**Keep this guide handy! 📌**
