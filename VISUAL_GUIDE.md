# Visual Architecture Guide

Text-based diagrams and flowcharts for the Veterinary Chatbot SDK.

## 1. High-Level System Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                      Customer's Website                          │
│                                                                  │
│  <script src="chatbot.js"></script>                             │
│  <script> window.VetChatbotConfig = {...} </script>             │
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                                                        │    │
│  │         Floating Chat Widget (bottom-right)           │    │
│  │         Embedded via iFrame                           │    │
│  │                                                        │    │
│  └────────────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────────┘
                           ▲
                           │ HTTP
                           ▼
┌──────────────────────────────────────────────────────────────────┐
│                    Your Domain / Server                          │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Frontend App (React)          Backend API (Express)            │
│  http://localhost:3000         http://localhost:5000            │
│  ┌──────────────────┐          ┌──────────────────┐            │
│  │ ChatWidget       │          │ /api/chat        │            │
│  │ ChatWindow       │◄────────►│ /api/appointments│            │
│  │ Components       │          │ /health          │            │
│  └──────────────────┘          └──────────────────┘            │
│                                        ▲                        │
│                                        │                        │
│                                        ▼                        │
│                              ┌──────────────────┐              │
│                              │  Google Gemini   │              │
│                              │  API             │              │
│                              └──────────────────┘              │
│                                        ▲                        │
│                                        │                        │
│                                        ▼                        │
│                              ┌──────────────────┐              │
│                              │  MongoDB         │              │
│                              │  - Conversations │              │
│                              │  - Appointments  │              │
│                              └──────────────────┘              │
└──────────────────────────────────────────────────────────────────┘
```

## 2. Chat Message Flow

```
User Types Message
        │
        ▼
MessageInput Component
        │
        ▼
useChat Hook
  - Add to messages (optimistic update)
  - Set isLoading = true
        │
        ▼
chatAPI.sendMessage()
  - POST /api/chat
        │
        ▼
Backend chatController
        │
        ▼
chatService.processMessage()
  - Detect intent
  - Route to handler
        │
        ├─→ Intent = "booking"? ──┐
        │                         │
        └─→ Intent = "question"?  │
                                  │
            ┌─────────────────────┴────────────────────┐
            │                                         │
            ▼                                         ▼
    appointmentService            geminiService
    .processBookingStep()          .generateResponse()
            │                                         │
            ├─ Collect data                         ├─ Add context
            ├─ Validate input                       ├─ Call Gemini API
            ├─ Ask next question                    ├─ Return response
            └─ Save when complete                   └─ Handle errors
            │                                         │
            └─────────────┬──────────────────────────┘
                          │
                          ▼
            conversationService.addMessage()
            (Store bot response)
                          │
                          ▼
            Return: { reply, metadata, sessionId }
                          │
                          ▼
                  chatAPI.sendMessage()
                  returns response
                          │
                          ▼
            useChat updates state
              - setMessages()
              - setIsLoading(false)
                          │
                          ▼
            MessageList re-renders
              - Auto-scroll to bottom
                          │
                          ▼
            User sees response
```

## 3. Appointment Booking State Machine

```
                    User: "I want to book an appointment"
                                    │
                                    ▼
                            Detect Intent: "booking"
                                    │
                    ┌───────────────┴───────────────┐
                    │                               │
                    ▼                               ▼
            Booking = TRUE                  Booking = FALSE
            Start State Machine             Regular Q&A
                    │
                    ▼
        ┌─────────────────────────┐
        │ State: ask_owner_name   │
        │ Bot: "What's the name?" │
        └─────────────────────────┘
                    │
        User: "John Doe"
                    │
                    ▼
        ┌─────────────────────────┐
        │ State: ask_pet_name     │
        │ Bot: "Pet name?"        │
        └─────────────────────────┘
                    │
        User: "Buddy"
                    │
                    ▼
        ┌─────────────────────────────┐
        │ State: ask_phone            │
        │ Validate phone format       │
        │ Bot: "Phone number?"        │
        └─────────────────────────────┘
                    │
        User: "(555) 123-4567"
                    │
                    ▼
        ┌─────────────────────────────┐
        │ State: ask_datetime         │
        │ Validate future date        │
        │ Bot: "Date and time?"       │
        └─────────────────────────────┘
                    │
        User: "2026-02-15 14:00"
                    │
                    ▼
        ┌──────────────────────────────────────┐
        │ State: confirm                       │
        │ Bot: "Confirm: John, Buddy, ..."    │
        └──────────────────────────────────────┘
                    │
        User: "Yes" / Agree
                    │
                    ▼
        ┌──────────────────────────────────────┐
        │ State: booked                        │
        │ Save to MongoDB                      │
        │ Bot: "Appointment confirmed!"        │
        └──────────────────────────────────────┘
```

## 4. Backend Request Lifecycle

```
HTTP Request: POST /api/chat
        │
        ▼
express.json() middleware
        │
        ▼
cors middleware
        │
        ▼
request logging middleware
        │
        ▼
router.post('/api/chat')
        │
        ▼
chatController.sendMessage()
        │
        ├─ Validate request
        │  ├─ Check sessionId exists
        │  └─ Check message exists
        │
        ├─ Call chatService.processMessage()
        │  │
        │  ├─ Get or create conversation
        │  │  └─ Query DB / Insert new doc
        │  │
        │  ├─ Detect user intent
        │  │  └─ Test against patterns
        │  │
        │  ├─ Route by intent
        │  │  ├─ Booking → appointmentService
        │  │  └─ Question → geminiService
        │  │
        │  └─ Save message to DB
        │     └─ conversationService.addMessage()
        │
        ├─ Format response
        │  └─ { success: true, reply, metadata }
        │
        └─ res.json()
                │
                ▼
        Response sent to client

On Error:
        │
        ▼
Caught by try-catch
        │
        ▼
errorHandler middleware
        │
        ▼
Format error response
        │
        ▼
res.status(500).json()
        │
        ▼
Log error
```

## 5. React Component Hierarchy

```
App
  │
  └─ ChatWidget
       │
       ├─ Floating Button (when closed)
       │   │
       │   └─ onClick → setIsOpen(true)
       │
       └─ ChatWindow (when open)
            │
            ├─ Header
            │  ├─ Title "Vet Chatbot"
            │  └─ Close Button
            │
            ├─ MessageList
            │  │
            │  ├─ Empty State (no messages)
            │  │
            │  └─ Messages[]
            │     │
            │     └─ MessageBubble (each message)
            │        ├─ role: "user"
            │        ├─ role: "bot"
            │        └─ Loading animation
            │
            └─ MessageInput
               ├─ Text Input Field
               └─ Send Button
```

## 6. Data Models Relationship

```
┌──────────────────────────────────┐
│     Conversation Document        │
├──────────────────────────────────┤
│ _id: ObjectId                    │
│ sessionId: "uuid-123"  ◄──┐      │
│ messages: [                      │
│   {                              │
│     role: "user",                │
│     content: "text",             │
│     timestamp: Date,             │
│     metadata: {                  │
│       intent: "booking",         │
│       step: "ask_owner_name"     │
│     }                            │
│   },                             │
│   { role: "bot", ... }           │
│ ]                                │
│ context: {                       │
│   userId, userName, petName      │
│ }                                │
│ createdAt, updatedAt             │
└──────────────────────────────────┘
            │
            │ Links via sessionId
            ▼
┌──────────────────────────────────┐
│   Appointment Document           │
├──────────────────────────────────┤
│ _id: ObjectId                    │
│ sessionId: "uuid-123"            │
│ ownerName: "John Doe"            │
│ petName: "Buddy"                 │
│ phone: "(555) 123-4567"          │
│ dateTime: Date("2026-02-15...")  │
│ status: "pending"                │
│ createdAt, updatedAt             │
└──────────────────────────────────┘
```

## 7. Service Layer Architecture

```
┌────────────────────────────────────────────────┐
│  Express Routes & Controllers                  │
│  (Thin HTTP adapters)                          │
└────────────────────────────────────────────────┘
        │
        │ Calls
        ▼
┌────────────────────────────────────────────────┐
│  Service Layer (Business Logic)                │
│                                                │
│  ┌─────────────────────────────────────────┐  │
│  │ chatService                             │  │
│  │ - Orchestrates flow                     │  │
│  │ - Calls other services                  │  │
│  │ - Returns business logic results        │  │
│  └─────────────────────────────────────────┘  │
│                                                │
│  ┌─────────────────────────────────────────┐  │
│  │ geminiService                           │  │
│  │ - Handles Gemini API calls              │  │
│  │ - System prompt enforcement             │  │
│  │ - Error handling                        │  │
│  └─────────────────────────────────────────┘  │
│                                                │
│  ┌─────────────────────────────────────────┐  │
│  │ appointmentService                      │  │
│  │ - State machine logic                   │  │
│  │ - Validation rules                      │  │
│  │ - Booking flow                          │  │
│  └─────────────────────────────────────────┘  │
│                                                │
│  ┌─────────────────────────────────────────┐  │
│  │ conversationService                     │  │
│  │ - Database operations                   │  │
│  │ - Query & retrieval                     │  │
│  │ - Message storage                       │  │
│  └─────────────────────────────────────────┘  │
└────────────────────────────────────────────────┘
        │
        │ Calls
        ▼
┌────────────────────────────────────────────────┐
│  Data Layer (Models)                           │
│                                                │
│  ┌─────────────────┐  ┌──────────────────┐   │
│  │  Conversation   │  │   Appointment    │   │
│  │   Mongoose      │  │   Mongoose       │   │
│  │   Schema        │  │   Schema         │   │
│  └─────────────────┘  └──────────────────┘   │
└────────────────────────────────────────────────┘
        │
        │ Queries
        ▼
┌────────────────────────────────────────────────┐
│  MongoDB                                       │
│  - Collections                                 │
│  - Documents                                   │
│  - Indexes                                     │
└────────────────────────────────────────────────┘
```

## 8. Frontend State Flow

```
User Interaction
        │
        ▼
MessageInput.handleSend()
        │
        ▼
useChat.sendMessage()
        │
        ├─ Update local state
        │  └─ setMessages([...old, userMsg])
        │
        ├─ Call API
        │  └─ chatAPI.sendMessage()
        │     └─ fetch POST /api/chat
        │
        ├─ Handle response
        │  └─ setMessages([...old, botMsg])
        │
        └─ Handle error
           └─ setError() + error message
                │
                ▼
        Component re-renders
                │
                ▼
        MessageList
                │
                ├─ Display all messages
                ├─ Auto-scroll to bottom
                └─ Show loading state
```

## 9. Session Management Flow

```
User visits website
        │
        ▼
sdk/chatbot.js loads
        │
        ▼
SessionManager.getSessionId()
        │
        ├─ Check localStorage["vet-chatbot-session-id"]
        │
        ├─ If exists
        │  └─ Use stored sessionId
        │
        └─ If not exists
           ├─ Generate new UUID
           ├─ Store in localStorage
           └─ Use for all requests
                │
                ▼
        SessionId sent with every API call
                │
                ▼
        Backend stores with conversation
                │
                ▼
        Conversation persisted in MongoDB
                │
                ▼
        User can refresh page
                │
                ▼
        SessionId retrieved from localStorage
                │
                ▼
        Same conversation continues
```

## 10. Error Handling Flow

```
Operation (API call, DB query, etc.)
        │
        ▼
Try Block Executes
        │
    ├─ Success
    │   └─ Return result
    │
    └─ Error Occurs
        │
        ▼
    Catch Block Catches
        │
        ▼
    Log Error (server-side)
        │
        ▼
    Generate User-Friendly Message
        │
        ▼
    Return Safe Response
    (Never expose tech details)
        │
        ├─ Send to client
        │   └─ { success: false, error: "..." }
        │
        └─ User sees friendly message
            └─ "Sorry, try again later"
```

## 11. SDK Embedding Process

```
Customer's Website HTML
        │
        ├─ <script> window.VetChatbotConfig = {...} </script>
        │
        └─ <script src="chatbot.js"></script>
                        │
                        ▼
            chatbot.js executes
                        │
                        ├─ Check DOM ready
                        ├─ Read window.VetChatbotConfig
                        │
                        ▼
                Create <div id="vet-chatbot-widget">
                        │
                        ▼
                Create <iframe>
                        │
                        ├─ src = window.VET_CHATBOT_APP_URL
                        ├─ Fixed position: bottom-right
                        ├─ Full viewport
                        │
                        ▼
                iframe.onload()
                        │
                        ├─ Pass config to iframe
                        │  └─ iframe.contentWindow.VetChatbotConfig
                        │
                        ▼
                React App Starts (inside iframe)
                        │
                        ▼
                sessionManager reads config
                        │
                        ▼
                ChatWidget mounts
                        │
                        ▼
                Floating button visible
```

## 12. Production Deployment Flow

```
Local Development
        │
        ├─ Backend: npm run dev
        ├─ Frontend: npm start
        └─ MongoDB: local
                │
                ▼
        Test & Verify
                │
                ├─ Chat flow works
                ├─ Booking flow works
                ├─ Errors handled
                └─ Mobile responsive
                │
                ▼
        Build for Production
                │
                ├─ Backend: npm install → npm start
                ├─ Frontend: npm run build
                └─ SDK: copy to CDN
                │
                ▼
        Deploy
                │
                ├─ Backend → Heroku/Railway
                ├─ Frontend → Vercel/Netlify
                └─ SDK → CDN/Static server
                │
                ▼
        Configure
                │
                ├─ Update .env in backend
                ├─ Update REACT_APP_API_URL in frontend
                ├─ Update VET_CHATBOT_APP_URL in SDK
                └─ CORS enabled for domain
                │
                ▼
        Launch
                │
                ├─ Add SDK to website
                ├─ Configure window.VetChatbotConfig
                ├─ Test in production
                └─ Monitor logs
```

---

These diagrams show how all the pieces fit together. Use them to understand the system architecture at a glance.
