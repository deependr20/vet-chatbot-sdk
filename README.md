# Veterinary Chatbot SDK

A production-quality, embeddable veterinary chatbot SDK built with React, Node.js, Express, MongoDB, and Google Gemini API.

## 🎯 Overview

This is a complete MERN stack solution for integrating an AI-powered veterinary assistant into any website. The chatbot:

- 🤖 Answers veterinary questions using Google Gemini API
- 📅 Handles conversational appointment booking
- 💬 Maintains chat history and context
- 🎨 Provides a polished, floating widget UI
- 📱 Works on mobile and desktop
- 🔌 Embeds via single script tag (no framework dependencies)

## 🏗️ Architecture

See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed architecture diagrams, data models, and design decisions.

### Tech Stack

| Component | Technology |
|-----------|------------|
| Frontend | React 18 (JavaScript) |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose |
| AI | Google Gemini API |
| SDK Loader | Vanilla JavaScript |

### Key Design Patterns

1. **Service Layer Architecture** - Business logic isolated in services
2. **State Machine** - Appointment booking uses explicit state transitions
3. **Session Management** - UUID-based sessions persisted in localStorage
4. **Separation of Concerns** - Controllers delegate to services, services to models
5. **Graceful Degradation** - Works without config, handles API failures

## 📦 Project Structure

```
vet-chatbot-sdk/
├── backend/                    # Node.js + Express server
│   ├── src/
│   │   ├── config/            # Database, Gemini, env config
│   │   ├── models/            # MongoDB schemas
│   │   ├── services/          # Business logic (Chat, Gemini, Appointment)
│   │   ├── controllers/       # HTTP request handlers
│   │   ├── routes/            # API route definitions
│   │   ├── middleware/        # Express middleware
│   │   ├── utils/             # Helpers, logger, constants
│   │   └── index.js           # Express app entry
│   └── package.json
│
├── frontend/                   # React chatbot UI
│   ├── src/
│   │   ├── components/        # React components (modular)
│   │   ├── hooks/             # useChat custom hook
│   │   ├── services/          # API client, session manager
│   │   ├── App.js             # Root component
│   │   └── index.js           # React DOM entry
│   └── package.json
│
├── sdk/
│   └── chatbot.js             # Embeddable loader script
│
├── ARCHITECTURE.md            # Detailed architecture docs
└── README.md                  # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js 14+
- MongoDB (local or Atlas connection string)
- Google Gemini API key

### 1. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your credentials:
# MONGODB_URI=mongodb://localhost:27017/vet-chatbot
# GEMINI_API_KEY=your-api-key-here
# PORT=5000
# FRONTEND_URL=http://localhost:3000

# Start development server
npm run dev
```

Backend will be running at `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env (optional, for custom API URL)
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env

# Start development server
npm start
```

Frontend will be running at `http://localhost:3000`

### 3. MongoDB Setup

Option A: Local MongoDB

```bash
# Make sure MongoDB is running
mongod
```

Option B: MongoDB Atlas (cloud)

Update `MONGODB_URI` in `.env`:

```
MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/vet-chatbot
```

### 4. Google Gemini API Setup

1. Get API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Add to backend `.env`:

```
GEMINI_API_KEY=your-key-here
```

## 🧪 Testing

### Test the Backend API Directly

```bash
# Test chat endpoint
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "sessionId": "test-session-123",
    "message": "My dog is limping",
    "context": {
      "petName": "Buddy",
      "userName": "John"
    }
  }'

# Test appointment endpoint
curl -X POST http://localhost:5000/api/appointments \
  -H "Content-Type: application/json" \
  -d '{
    "sessionId": "test-session-123",
    "ownerName": "John Doe",
    "petName": "Buddy",
    "phone": "(555) 123-4567",
    "dateTime": "2026-02-15T14:00:00Z"
  }'
```

### Test in Browser

1. Open `http://localhost:3000` - React app loads with chatbot widget
2. Click the floating button to open chat
3. Try:
   - "What should I feed my cat?" (general question)
   - "I want to book an appointment" (booking flow)

### Test SDK Embedding

Create a test HTML file:

```html
<!DOCTYPE html>
<html>
<head>
  <title>Test Vet Chatbot SDK</title>
</head>
<body>
  <h1>My Pet Care Website</h1>
  <p>The chatbot should appear in the bottom-right corner</p>

  <!-- SDK Config (optional) -->
  <script>
    window.VetChatbotConfig = {
      userId: "user_123",
      userName: "John Doe",
      petName: "Buddy",
      source: "test-website"
    };
    window.VET_CHATBOT_APP_URL = "http://localhost:3000";
  </script>

  <!-- Load SDK -->
  <script src="http://localhost:5000/../sdk/chatbot.js"></script>
</body>
</html>
```

## 📋 API Reference

### POST /api/chat

Send a message and get AI response.

**Request:**

```json
{
  "sessionId": "uuid-string",
  "message": "My dog has been limping",
  "context": {
    "userId": "user_123",
    "userName": "John Doe",
    "petName": "Buddy",
    "source": "marketing-website"
  }
}
```

**Response:**

```json
{
  "success": true,
  "reply": "Limping can have several causes...",
  "metadata": {
    "intent": "general_question",
    "step": null
  },
  "sessionId": "uuid-string"
}
```

### POST /api/appointments

Save an appointment.

**Request:**

```json
{
  "sessionId": "uuid-string",
  "ownerName": "John Doe",
  "petName": "Buddy",
  "phone": "(555) 123-4567",
  "dateTime": "2026-02-15T14:00:00Z"
}
```

**Response:**

```json
{
  "success": true,
  "appointmentId": "appt_123",
  "message": "Appointment saved successfully"
}
```

## 🎯 Key Features

### 1. AI-Powered Veterinary Q&A

- Uses Google Gemini API with veterinary system prompt
- Only answers pet-related questions (politely redirects others)
- Maintains conversation history for context
- Graceful error handling

**System Prompt Focus:**
- Pet care & wellness
- Vaccinations & immunizations
- Diet & nutrition
- Common illnesses & symptoms
- Preventive care

### 2. Conversational Appointment Booking

State-based flow that:
- Detects booking intent ("book appointment", "schedule a visit", etc.)
- Collects details step-by-step (owner name → pet name → phone → date/time)
- Validates inputs (phone format, future date)
- Confirms details before saving
- Stores appointment in MongoDB

**Example Flow:**
```
User: "I want to book an appointment"
Bot: "Great! What's the pet owner's name?"
User: "John Doe"
Bot: "And what's your pet's name?"
User: "Buddy"
Bot: "What's the best phone number..."
... (continues until confirmed)
```

### 3. Floating Widget UI

- Bottom-right corner (desktop) or full-screen (mobile)
- Expandable/collapsible
- Message history with timestamps
- Loading indicators
- Empty state with helpful prompt
- Clean, modern design

### 4. Session Management

- Auto-generated UUID session per device
- Persisted in localStorage
- Survives page reloads
- Enables conversation continuity
- Links conversations to appointments

## 🔧 Configuration

### Backend Configuration

Create `backend/.env`:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/vet-chatbot

# AI
GEMINI_API_KEY=your-api-key-here

# Server
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Frontend Configuration

Optional `frontend/.env`:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### SDK Configuration

On embedding site:

```html
<script>
  window.VetChatbotConfig = {
    userId: "user_123",          // Optional: your user ID
    userName: "John Doe",        // Optional: user's name
    petName: "Buddy",            // Optional: pet's name
    source: "marketing-website"  // Optional: tracking source
  };
  window.VET_CHATBOT_APP_URL = "https://your-domain.com"; // App URL
</script>

<script src="https://your-domain.com/chatbot.js"></script>
```

## 🏭 Production Deployment

### 1. Backend Deployment (Node.js)

Deploy to Heroku, Railway, or your preferred platform:

```bash
# Build & start
npm install
PORT=5000 npm start
```

Environment variables:
- `MONGODB_URI` - Atlas connection string
- `GEMINI_API_KEY` - Your API key
- `FRONTEND_URL` - Where React app is hosted
- `NODE_ENV=production`

### 2. Frontend Deployment (React)

Build static files:

```bash
cd frontend
npm run build
# Outputs to build/ folder
```

Deploy to Vercel, Netlify, or CDN:

```bash
# Example: Vercel
vercel --prod
```

### 3. SDK Distribution

Host `sdk/chatbot.js` on your CDN:

```html
<script src="https://cdn.your-domain.com/chatbot.js"></script>
```

## 📊 Database Schema

### Conversation

```javascript
{
  _id: ObjectId,
  sessionId: String,         // Unique per user/device
  messages: [
    {
      role: 'user'|'bot',
      content: String,
      timestamp: Date,
      metadata: {
        intent: String,      // 'booking', 'general_question'
        step: String         // Current state in booking flow
      }
    }
  ],
  context: {
    userId: String,
    userName: String,
    petName: String,
    source: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Appointment

```javascript
{
  _id: ObjectId,
  sessionId: String,
  ownerName: String,
  petName: String,
  phone: String,
  dateTime: Date,
  status: 'pending'|'confirmed'|'cancelled',
  createdAt: Date,
  updatedAt: Date
}
```

## 🎨 Customization

### Change Bot Personality

Edit `backend/src/utils/constants.js`:

```javascript
const VETERINARY_SYSTEM_PROMPT = `You are a helpful veterinary assistant...`
```

### Customize UI Colors

Edit component CSS files:
- `frontend/src/components/ChatWidget/ChatWidget.css`
- `frontend/src/components/MessageBubble/MessageBubble.css`

### Add New API Endpoints

1. Create controller in `backend/src/controllers/`
2. Create service in `backend/src/services/`
3. Create route in `backend/src/routes/`
4. Register route in `backend/src/index.js`

### Extend Appointment Fields

1. Update `backend/src/models/Appointment.js`
2. Update `backend/src/services/appointmentService.js`
3. Update booking state machine in constants

## 🐛 Troubleshooting

### Backend won't start

```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

→ Make sure MongoDB is running. Start with `mongod`

```
Error: Missing required environment variables
```

→ Copy `.env.example` to `.env` and fill in values

### Frontend API calls fail

```
Error: Failed to send message
```

→ Check REACT_APP_API_URL matches backend port
→ Ensure backend is running at http://localhost:5000

### Gemini API errors

```
Error: GEMINI_API_KEY is invalid
```

→ Get a new API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
→ Make sure you have API quota available

### SDK doesn't load in iframe

→ Check CORS headers in backend
→ Ensure REACT_APP_API_URL is correct
→ Check browser console for errors

## 📈 Monitoring & Analytics

In production, consider adding:

- **Error Tracking**: Sentry, LogRocket
- **Analytics**: Google Analytics, Mixpanel
- **Performance**: NewRelic, DataDog
- **Logs**: ELK Stack, CloudWatch

Currently logs are printed to console. For production:

```javascript
// backend/src/utils/logger.js - Add Winston, Bunyan, etc.
```

## 🚦 Future Improvements

- [ ] Streaming responses from Gemini (better UX)
- [ ] Multi-language support
- [ ] Appointment rescheduling/cancellation
- [ ] Admin dashboard for managing appointments
- [ ] Email confirmations for appointments
- [ ] SMS notifications
- [ ] Integration with actual vet clinic systems
- [ ] Rate limiting & usage quotas
- [ ] User authentication (OAuth, etc.)
- [ ] Sentiment analysis
- [ ] Analytics dashboard
- [ ] A/B testing capabilities
- [ ] Custom branding per client
- [ ] WebSocket support for real-time updates

## 🤝 Contributing

This is a production reference implementation. For modifications:

1. Follow the existing code structure
2. Add comments explaining non-obvious logic
3. Update ARCHITECTURE.md if design changes
4. Test end-to-end before committing

## 📝 Design Decisions & Trade-offs

### Decision: Vanilla JS SDK Loader

**Why:** No framework dependencies, minimal footprint, works everywhere
**Trade-off:** Less interactivity compared to direct React integration
**Alternative considered:** Web Components (more complex)

### Decision: iframe Embedding

**Why:** Complete isolation, no CSS conflicts, security
**Trade-off:** Cross-origin restrictions, slightly larger bundle
**Alternative considered:** Direct DOM injection (risky, conflicts)

### Decision: State Machine for Bookings

**Why:** Clear, maintainable, testable
**Trade-off:** More code than simple if-else chains
**Alternative considered:** Hardcoded linear flow (less flexible)

### Decision: No Database Transactions

**Why:** Simpler code, faster development
**Trade-off:** Potential race conditions in rare cases
**Future:** Add transactions for multi-step operations

### Decision: Synchronous Gemini Calls

**Why:** Simpler implementation, works for most cases
**Trade-off:** Can feel slower for large responses
**Future:** Implement streaming for better UX

## 📚 Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md) - Detailed architecture & design
- [API Reference](#-api-reference) - Endpoint documentation
- [Code Comments](./backend/src/) - Inline documentation

## 📄 License

MIT

## 🙋 Support

For issues, questions, or contributions:
1. Check existing documentation
2. Review code comments
3. Check GitHub issues
4. Create detailed issue with reproduction steps

---

**Built with ❤️ for veterinary professionals and pet owners**
