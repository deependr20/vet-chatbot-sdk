# Backend - Veterinary Chatbot API Server

Node.js + Express REST API server for the veterinary chatbot.

## 📋 Structure

```
src/
├── config/               # Configuration & initialization
│   ├── env.js           # Environment variables validation
│   ├── database.js      # MongoDB connection
│   └── gemini.js        # Google Gemini API client
├── models/              # MongoDB schemas
│   ├── Conversation.js  # Chat history schema
│   └── Appointment.js   # Appointment schema
├── services/            # Business logic (isolated from HTTP)
│   ├── chatService.js       # Orchestrates chat flow
│   ├── geminiService.js     # AI integration
│   ├── appointmentService.js # Booking state machine
│   └── conversationService.js # Database operations
├── controllers/         # HTTP request handlers
│   ├── chatController.js     # /api/chat handler
│   └── appointmentController.js # /api/appointments handler
├── routes/             # API route definitions
│   ├── chat.js         # Chat routes
│   └── appointments.js # Appointment routes
├── middleware/         # Express middleware
│   └── errorHandler.js # Global error handling
├── utils/              # Utilities & constants
│   ├── logger.js       # Logging
│   └── constants.js    # System prompts, patterns
└── index.js            # Express app entry point
```

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your credentials
# Required:
#   - MONGODB_URI
#   - GEMINI_API_KEY

# Start development server (with hot reload)
npm run dev

# Or start production server
npm start
```

Server will be available at `http://localhost:5000`

## 🏗️ Architecture Principles

### 1. Separation of Concerns

- **Controllers** - Handle HTTP requests/responses only
- **Services** - Contain all business logic
- **Models** - Define data schemas
- **Routes** - Define endpoint mappings

```
HTTP Request → Controller → Service → Model → Database
     ↓            ↓          ↓         ↓         ↓
  Validate    Delegate    Execute   Query    Persist
```

### 2. Service Layer Design

Each service has a single responsibility:

- **chatService.js** - Orchestrates the chat flow
- **geminiService.js** - Handles AI API calls
- **appointmentService.js** - Manages booking state machine
- **conversationService.js** - Handles database operations

Services don't know about HTTP (no req/res). This makes them reusable and testable.

### 3. State Machine for Appointments

Booking flow uses explicit states:

```
ask_owner_name → ask_pet_name → ask_phone → ask_datetime → confirm → booked
```

Each transition is deliberate and validated. No hidden state.

### 4. Error Handling Strategy

```
API Call
  ↓
Error caught in service
  ↓
Graceful fallback (user-friendly message)
  ↓
Error logged server-side
  ↓
Safe response to client (never crashes)
```

## 📚 Key Services

### ChatService

Orchestrates the main chat flow:

```javascript
chatService.processMessage(sessionId, userMessage, context)
```

1. Detects intent ("booking" vs "general_question")
2. Routes to appropriate handler (Gemini or Appointment)
3. Stores messages in database
4. Returns response

### GeminiService

Wraps Google Gemini API:

```javascript
geminiService.generateResponse(userMessage, history, context)
```

- System prompt enforces veterinary-only responses
- Builds context from user/pet info
- Handles API errors gracefully
- Returns formatted response

### AppointmentService

Manages conversational booking:

```javascript
appointmentService.processBookingStep(state, userInput)
```

State machine that:
- Collects required information one question at a time
- Validates inputs (phone format, future dates)
- Allows confirmation before saving
- Persists to database

### ConversationService

Database operations for chat history:

```javascript
conversationService.getOrCreateConversation(sessionId, context)
conversationService.addMessage(sessionId, role, content, metadata)
```

## 🔌 API Endpoints

### POST /api/chat

Send message, get response

**Request:**
```json
{
  "sessionId": "uuid",
  "message": "text",
  "context": { "userName": "...", "petName": "..." }
}
```

**Response:**
```json
{
  "success": true,
  "reply": "Bot response...",
  "metadata": { "intent": "...", "step": "..." },
  "sessionId": "uuid"
}
```

### POST /api/appointments

Save appointment

**Request:**
```json
{
  "sessionId": "uuid",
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

## 🔐 Configuration

### Environment Variables

Required:

```env
MONGODB_URI=mongodb://localhost:27017/vet-chatbot
GEMINI_API_KEY=your-key-here
```

Optional:

```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

## 📊 Data Models

### Conversation

```javascript
{
  sessionId: String,      // Unique per session
  messages: [
    {
      role: 'user' | 'bot',
      content: String,
      timestamp: Date,
      metadata: {
        intent: String,
        step: String
      }
    }
  ],
  context: {
    userId: String,
    userName: String,
    petName: String,
    source: String
  }
}
```

### Appointment

```javascript
{
  sessionId: String,
  ownerName: String,
  petName: String,
  phone: String,
  dateTime: Date,
  status: 'pending' | 'confirmed' | 'cancelled'
}
```

## 🧪 Testing

### Manual API Testing

```bash
# Test chat endpoint
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "sessionId": "test-123",
    "message": "My dog is limping",
    "context": {"petName": "Buddy"}
  }'

# Test health endpoint
curl http://localhost:5000/health
```

### Automated Tests

```bash
npm test
```

(Note: Tests not included in MVP, add Jest + setup for production)

## 🚨 Error Handling

The API gracefully handles errors:

1. **Validation Errors** - 400 status, clear message
2. **Not Found** - 404 status
3. **Server Errors** - 500 status with fallback message
4. **External API Errors** - 500 status, bot provides fallback response

Example error response:

```json
{
  "success": false,
  "error": "Missing required fields: sessionId, message"
}
```

## 📝 Adding New Features

### Add a New API Endpoint

1. Create controller:

```javascript
// controllers/newController.js
const newController = async (req, res) => {
  try {
    const result = await someService.doSomething(req.body);
    return res.json({ success: true, data: result });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
module.exports = { newController };
```

2. Create route:

```javascript
// routes/new.js
const router = express.Router();
const controller = require('../controllers/newController');
router.post('/', controller.newController);
module.exports = router;
```

3. Register in `index.js`:

```javascript
const newRoutes = require('./routes/new');
app.use('/api/new', newRoutes);
```

### Add a New Service

Create `services/newService.js`:

```javascript
class NewService {
  async doSomething(data) {
    // Your logic here
  }
}
module.exports = new NewService();
```

Import and use in controllers/other services.

## 🚀 Production Deployment

### Heroku

```bash
heroku create vet-chatbot-api
heroku addons:create mongolab:sandbox  # MongoDB
heroku config:set GEMINI_API_KEY=xxx
heroku config:set FRONTEND_URL=https://your-frontend.com
git push heroku main
```

### Docker

```bash
docker build -t vet-chatbot-backend .
docker run -e MONGODB_URI=... -e GEMINI_API_KEY=... -p 5000:5000 vet-chatbot-backend
```

### Environment for Production

```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/vet-chatbot
GEMINI_API_KEY=production-key
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://your-frontend-domain.com
```

## 📈 Monitoring

Add these in production:

- **Error tracking**: Sentry
- **Performance**: New Relic
- **Logging**: ELK Stack
- **Metrics**: Datadog

Example Sentry integration:

```javascript
const Sentry = require("@sentry/node");
Sentry.init({ dsn: process.env.SENTRY_DSN });
app.use(Sentry.Handlers.errorHandler());
```

## 🔍 Debugging

### Enable Debug Logs

```bash
NODE_ENV=development npm run dev
```

Logs will show:
- Request paths
- Database operations
- API calls
- Errors with stack traces

### Debug in VS Code

Create `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Launch Backend",
      "program": "${workspaceFolder}/backend/src/index.js",
      "restart": true,
      "console": "integratedTerminal"
    }
  ]
}
```

## 📚 Dependencies

- **express** - Web framework
- **mongoose** - MongoDB ODM
- **@google/generative-ai** - Gemini API
- **uuid** - Session IDs
- **dotenv** - Environment variables
- **cors** - Cross-origin support
- **body-parser** - JSON parsing

## ✅ Checklist for Production

- [ ] Environment variables set in production
- [ ] MongoDB Atlas cluster created
- [ ] Gemini API key obtained
- [ ] CORS configured for frontend domain
- [ ] Error tracking (Sentry) setup
- [ ] Logs aggregated (ELK, CloudWatch)
- [ ] Database backups enabled
- [ ] Rate limiting configured
- [ ] API monitoring in place
- [ ] Security headers added

## 🤝 Contributing

When modifying:

1. Follow existing code structure
2. Add meaningful comments
3. Use clear variable names
4. Keep services focused on single responsibility
5. Test API endpoints with curl or Postman
6. Update this README if adding features

## 📖 Further Reading

- See main [README.md](../README.md) for full project documentation
- See [ARCHITECTURE.md](../ARCHITECTURE.md) for system design
- [Express.js Docs](https://expressjs.com/)
- [Mongoose Docs](https://mongoosejs.com/)
- [Google Gemini API](https://ai.google.dev/tutorials/python_quickstart)
