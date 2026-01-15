# Veterinary Chatbot SDK - Architecture & Design

## 1. Folder Structure

```
vet-chatbot-sdk/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js          # MongoDB connection setup
│   │   │   ├── gemini.js            # Google Gemini API config
│   │   │   └── env.js               # Environment variable validation
│   │   ├── models/
│   │   │   ├── Conversation.js      # Chat history schema
│   │   │   └── Appointment.js       # Appointment booking schema
│   │   ├── services/
│   │   │   ├── chatService.js       # Core chat logic, message processing
│   │   │   ├── geminiService.js     # Gemini API calls with system prompts
│   │   │   ├── appointmentService.js # Appointment booking state machine
│   │   │   └── conversationService.js # DB operations for conversations
│   │   ├── controllers/
│   │   │   ├── chatController.js    # /chat endpoint handler
│   │   │   └── appointmentController.js # /appointments endpoint handler
│   │   ├── routes/
│   │   │   ├── chat.js              # Chat routes
│   │   │   └── appointments.js      # Appointment routes
│   │   ├── middleware/
│   │   │   ├── errorHandler.js      # Global error handling
│   │   │   └── validation.js        # Input validation
│   │   ├── utils/
│   │   │   ├── logger.js            # Logging utility
│   │   │   └── constants.js         # System prompts, constants
│   │   └── index.js                 # Express app entry point
│   ├── .env                         # Environment variables
│   ├── .env.example                 # Example env file
│   ├── package.json
│   └── README.md
│
├── frontend/
│   ├── public/
│   │   └── index.html               # React mount point
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatWidget/
│   │   │   │   ├── ChatWidget.js    # Main widget container
│   │   │   │   └── ChatWidget.css
│   │   │   ├── ChatWindow/
│   │   │   │   ├── ChatWindow.js    # Expanded chat view
│   │   │   │   └── ChatWindow.css
│   │   │   ├── MessageList/
│   │   │   │   ├── MessageList.js   # Chat history display
│   │   │   │   └── MessageList.css
│   │   │   ├── MessageBubble/
│   │   │   │   ├── MessageBubble.js # Individual message
│   │   │   │   └── MessageBubble.css
│   │   │   └── MessageInput/
│   │   │       ├── MessageInput.js  # Input + send button
│   │   │       └── MessageInput.css
│   │   ├── services/
│   │   │   ├── chatAPI.js           # Backend API calls
│   │   │   └── sessionManager.js    # Session & config management
│   │   ├── hooks/
│   │   │   └── useChat.js           # Custom hook for chat state
│   │   ├── App.js                   # Root React component
│   │   ├── App.css
│   │   └── index.js                 # React entry point
│   ├── package.json
│   └── README.md
│
├── sdk/
│   ├── chatbot.js                   # Loader script (vanilla JS)
│   └── chatbot.css                  # SDK styling (optional)
│
├── docker-compose.yml               # MongoDB + services (optional)
├── README.md                         # Main documentation
└── .gitignore
```

---

## 2. Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Website                        │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ <script src="chatbot.js"></script>                   │   │
│  │ window.VetChatbotConfig = { userId, userName, ... } │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                          │
                          │ (SDK Loader fetches React app)
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                   React Chatbot Widget                       │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ ChatWidget → ChatWindow → [MessageList, MessageInput]│   │
│  │ Manages state, UI, user interactions                │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                          │
                          │ (HTTP REST API)
                          ▼
┌─────────────────────────────────────────────────────────────┐
│            Express Backend (REST APIs)                       │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ POST /chat        → chatController → chatService    │   │
│  │ POST /appointments → appointmentController          │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                          │
         ┌────────────────┼────────────────┐
         │                │                │
         ▼                ▼                ▼
    ┌────────┐      ┌────────┐      ┌──────────┐
    │MongoDB │      │Gemini  │      │ Services │
    │(persist)│      │API     │      │(booking) │
    └────────┘      └────────┘      └──────────┘
```

---

## 3. Data Models

### Conversation Model
```javascript
{
  _id: ObjectId,
  sessionId: "uuid-string",        // Unique session per user/device
  messages: [
    {
      role: "user" | "bot",
      content: "message text",
      timestamp: Date,
      metadata: { intent: "booking", step: "ask_owner_name" }
    }
  ],
  context: {
    userId: "user_123",              // From SDK config
    userName: "John Doe",
    petName: "Buddy",
    source: "marketing-website"
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Appointment Model
```javascript
{
  _id: ObjectId,
  sessionId: "uuid-string",        // Link to conversation
  ownerName: "John Doe",
  petName: "Buddy",
  phone: "+1-555-1234",
  dateTime: Date,
  status: "pending" | "confirmed", // For future use
  createdAt: Date,
  updatedAt: Date
}
```

---

## 4. Key Design Decisions

### A. SDK Loader Strategy
- **Choice**: Vanilla JS loader that injects iframe with React app
- **Why**: Avoids conflicts with host website's React version, clean isolation
- **Alternative considered**: Direct DOM injection (more complex, potential conflicts)

### B. Session Management
- Use sessionId (UUID) per device/session
- Store in localStorage for persistence across page reloads
- Share sessionId in all API requests

### C. Appointment Booking State Machine
```javascript
States: {
  "ask_owner_name" → collect ownerName
  "ask_pet_name"   → collect petName
  "ask_phone"      → collect phone
  "ask_datetime"   → collect dateTime
  "confirm"        → show confirmation
  "booked"         → save & confirm
}

Transitions: state-based, not linear (skip if already have data)
```

### D. Gemini API Integration
- System prompt enforces veterinary-only responses
- All user messages prepended with context (pet info)
- Service layer abstracts API calls, enables easy swapping

### E. Error Handling Strategy
- Graceful fallbacks (show error messages in chat)
- Log errors server-side
- Prevent 500 responses from crashing the widget

---

## 5. Module Breakdown & Dependencies

### Backend Initialization Flow
1. **env.js** → Validate environment variables
2. **database.js** → Connect MongoDB
3. **config/gemini.js** → Initialize Gemini client
4. **Models** → Define schemas
5. **Services** → Create business logic layer
6. **Controllers** → Wire controllers to services
7. **Routes** → Register all routes
8. **index.js** → Start Express server

### Frontend Flow
1. **chatAPI.js** → Setup axios/fetch for backend
2. **sessionManager.js** → Initialize sessionId from localStorage
3. **useChat hook** → Manage chat state globally
4. **Components** → Build UI from bottom-up (MessageBubble → MessageList → ChatWindow → ChatWidget)

### SDK Loader Flow
1. Check for `window.VetChatbotConfig`
2. Generate/retrieve sessionId
3. Inject iframe or div container
4. Load React app bundle
5. Pass config via postMessage or props

---

## 6. API Specification

### POST /chat
**Request:**
```json
{
  "sessionId": "uuid",
  "message": "My dog has been limping",
  "context": {
    "petName": "Buddy",
    "userName": "John"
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
  "sessionId": "uuid"
}
```

### POST /appointments
**Request:**
```json
{
  "sessionId": "uuid",
  "ownerName": "John Doe",
  "petName": "Buddy",
  "phone": "+1-555-1234",
  "dateTime": "2026-02-15T14:00:00Z"
}
```

**Response:**
```json
{
  "success": true,
  "appointmentId": "appt_123",
  "message": "Appointment confirmed!"
}
```

---

## 7. Implementation Order

1. **Backend Foundation** (Database, Models, Config)
2. **Chat Service** (Gemini integration, message processing)
3. **Appointment Service** (State machine, booking flow)
4. **Controllers & Routes** (Wire everything together)
5. **React Frontend** (Components, hooks, API integration)
6. **SDK Loader** (Embedding script)
7. **Testing & Documentation**

---

## 8. Assumptions & Trade-offs

### Assumptions
- MongoDB is running locally or via connection string
- Gemini API key is valid and has quota
- Sessions last 24 hours (can be customized)
- Phone validation is basic (regex, not full E.164)

### Trade-offs
- **No authentication** (for public websites) vs more secure (passwords, OAuth)
- **No database transactions** (simpler code) vs ACID compliance for complex flows
- **Synchronous Gemini calls** (simpler) vs streaming responses (better UX)
- **Basic validation** vs comprehensive input sanitization

---

## 9. Future Improvements

- [ ] Streaming responses from Gemini
- [ ] Multi-language support
- [ ] Appointment rescheduling/cancellation
- [ ] Admin dashboard for appointment management
- [ ] Analytics & conversation insights
- [ ] Email confirmations for appointments
- [ ] SMS notifications
- [ ] Vet clinic integration (availability)
- [ ] Rate limiting & usage tracking
- [ ] User authentication

---

## 10. Tech Choices Explained

| Component | Choice | Reason |
|-----------|--------|--------|
| Frontend | React (JavaScript) | Simple, modular UI | 
| Backend | Node.js + Express | Fast, event-driven, JavaScript full-stack |
| Database | MongoDB + Mongoose | Flexible schema, document-oriented |
| AI | Google Gemini | Powerful, affordable, good for instruction following |
| SDK Loading | Vanilla JS | No dependencies, works everywhere |
| Session | UUID + localStorage | Stateless, scalable approach |

This architecture prioritizes **maintainability** (clear separation of concerns), **scalability** (stateless design), and **reusability** (modular services) while keeping the code straightforward (no premature optimization).
