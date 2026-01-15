# Developer Onboarding Checklist

Comprehensive checklist for getting up to speed with the Vet Chatbot SDK.

## Phase 1: Understanding (1-2 hours)

### Read Documentation
- [ ] README.md (overview)
- [ ] ARCHITECTURE.md (design)
- [ ] PROJECT_SUMMARY.md (what's included)
- [ ] VISUAL_GUIDE.md (diagrams)

### Quick Knowledge Check
After reading, can you answer:
- [ ] What are the 4 main components? (Frontend, Backend, SDK, DB)
- [ ] How does the SDK load on a website?
- [ ] What is the state machine for appointments?
- [ ] Which service handles Gemini API calls?

## Phase 2: Local Setup (30 minutes)

### Prerequisites
- [ ] Node.js 14+ installed
- [ ] MongoDB running (local or Atlas)
- [ ] Git installed
- [ ] Code editor (VS Code recommended)

### Environment Setup
- [ ] Clone repository
- [ ] Copy `backend/.env.example` to `backend/.env`
- [ ] Get Gemini API key from Google AI Studio
- [ ] Add Gemini key to `backend/.env`
- [ ] Update `MONGODB_URI` in `backend/.env`

### Install Dependencies
- [ ] `cd backend && npm install`
- [ ] `cd frontend && npm install`
- [ ] Verify no install errors

### Start Services
- [ ] Start MongoDB: `mongod` (or Atlas connection)
- [ ] Start backend: `cd backend && npm run dev`
  - [ ] Verify: "✓ Server running on http://localhost:5000"
- [ ] Start frontend: `cd frontend && npm start`
  - [ ] Verify: "webpack compiled" message

## Phase 3: Testing & Verification (30 minutes)

### Manual Testing
- [ ] Open http://localhost:3000
- [ ] See floating chat button in bottom-right
- [ ] Click button to open chat
- [ ] Send message: "What should I feed my dog?"
  - [ ] Bot responds with veterinary advice
- [ ] Type: "I want to book an appointment"
  - [ ] Bot starts booking flow
  - [ ] Responds with "What's the owner's name?"

### API Testing
- [ ] Test chat endpoint with curl:
  ```bash
  curl -X POST http://localhost:5000/api/chat \
    -H "Content-Type: application/json" \
    -d '{"sessionId":"test","message":"help","context":{}}'
  ```
  - [ ] Response status: 200
  - [ ] Response has `reply` field

- [ ] Test health endpoint:
  ```bash
  curl http://localhost:5000/health
  ```
  - [ ] Response: `{"status":"ok"}`

### Database Verification
- [ ] Open MongoDB client (mongosh or Compass)
- [ ] Connect to `vet-chatbot` database
- [ ] Check `conversations` collection
  - [ ] Should have documents from your chat
- [ ] Check `appointments` collection
  - [ ] May be empty if you didn't complete booking

### Browser DevTools
- [ ] Open DevTools (F12)
- [ ] Go to Network tab
- [ ] Send a chat message
- [ ] Verify POST request to `/api/chat`
  - [ ] Request payload includes `sessionId`, `message`
  - [ ] Response includes `reply`, `metadata`
- [ ] Go to Console tab
  - [ ] No error messages
  - [ ] No warnings (except normal React warnings)

## Phase 4: Code Exploration (1-2 hours)

### Backend Code Tour
- [ ] Open `backend/src/index.js`
  - [ ] Understand: Starts Express, connects DB, initializes Gemini
  - [ ] Time: 5 min
  
- [ ] Open `backend/src/services/chatService.js`
  - [ ] Understand: Main orchestration logic
  - [ ] Find: `_detectIntent()` function
  - [ ] Time: 10 min

- [ ] Open `backend/src/services/geminiService.js`
  - [ ] Understand: How it calls Gemini
  - [ ] Find: `VETERINARY_SYSTEM_PROMPT`
  - [ ] Time: 10 min

- [ ] Open `backend/src/services/appointmentService.js`
  - [ ] Understand: State machine implementation
  - [ ] Find: `processBookingStep()` function
  - [ ] Time: 15 min

- [ ] Open `backend/src/models/Conversation.js`
  - [ ] Understand: MongoDB schema
  - [ ] Time: 5 min

### Frontend Code Tour
- [ ] Open `frontend/src/App.js`
  - [ ] Understand: Root component structure
  - [ ] Time: 3 min

- [ ] Open `frontend/src/components/ChatWidget/ChatWidget.js`
  - [ ] Understand: Main widget component
  - [ ] Time: 10 min

- [ ] Open `frontend/src/hooks/useChat.js`
  - [ ] Understand: State management
  - [ ] Time: 10 min

- [ ] Open `frontend/src/services/chatAPI.js`
  - [ ] Understand: Backend API client
  - [ ] Time: 5 min

### SDK Code Tour
- [ ] Open `sdk/chatbot.js`
  - [ ] Understand: How SDK embeds on websites
  - [ ] Time: 10 min

## Phase 5: Feature Implementation (Varies)

### If Modifying Backend
- [ ] Read: `backend/README.md` section "Adding New Features"
- [ ] Identify file to modify
- [ ] Make change
- [ ] Test with curl or Postman
- [ ] Verify in MongoDB

### If Modifying Frontend
- [ ] Read: `frontend/README.md` section "Component Customization"
- [ ] Identify component to modify
- [ ] Make change
- [ ] Hot reload automatically (should see result)
- [ ] Test in browser DevTools

### If Adding New Service
1. Create new file in `services/`
2. Implement class with methods
3. Export single instance at bottom
4. Import in controller/service that needs it
5. Call the method
6. Test

## Phase 6: Debugging Guide

### Backend Not Starting?
- [ ] Check error message in terminal
- [ ] Run: `node backend/src/index.js` directly
- [ ] Verify `.env` has `MONGODB_URI` and `GEMINI_API_KEY`
- [ ] Check MongoDB is running

### Frontend Not Starting?
- [ ] Check error message in terminal
- [ ] Verify `node_modules` exists
- [ ] Try: `npm cache clean --force` then `npm install`
- [ ] Check port 3000 not in use

### API Calls Failing?
- [ ] Check DevTools Network tab
- [ ] Verify backend URL matches
- [ ] Check backend logs for errors
- [ ] Verify `CORS` in backend (should allow localhost:3000)

### Chat Not Responding?
- [ ] Check backend logs for errors
- [ ] Verify Gemini API key is valid
- [ ] Check Gemini API quota not exceeded
- [ ] Try simple message: "Hello"

### Appointment Booking Not Working?
- [ ] Try booking flow step by step
- [ ] Check backend logs for state transitions
- [ ] Verify MongoDB can write
- [ ] Check appointment data saved in DB

## Phase 7: Testing Scenarios

### Test Case: General Veterinary Question
Steps:
1. Open chatbot
2. Type: "My dog has been itching a lot"
3. Expected: Bot responds with veterinary advice

### Test Case: Non-Veterinary Question
Steps:
1. Open chatbot
2. Type: "What's the capital of France?"
3. Expected: Bot politely declines, redirects to pet topics

### Test Case: Appointment Booking
Steps:
1. Type: "I want to book an appointment"
2. Respond: "John Smith"
3. Respond: "Max"
4. Respond: "(555) 123-4567"
5. Respond: "2026-02-15 14:00"
6. Respond: "Yes"
7. Expected: Appointment saved to MongoDB

### Test Case: Session Persistence
Steps:
1. Open chatbot
2. Type: "Hello"
3. Refresh page
4. Expected: Previous message still visible, same sessionId

### Test Case: Mobile Responsiveness
Steps:
1. Open DevTools
2. Toggle device toolbar (mobile view)
3. Click button - should expand
4. Type and send message
5. Expected: Chat window fits on screen, is usable

### Test Case: Error Recovery
Steps:
1. Stop backend server
2. Try to send message in chatbot
3. Expected: Error message shows in chat
4. Restart backend
5. Try again
6. Expected: Message goes through

## Phase 8: Deployment Readiness

### Before First Deployment
- [ ] Read: INTEGRATION.md
- [ ] Read: backend/README.md "Production Deployment"
- [ ] Create production .env file
- [ ] Update MongoDB to production instance (Atlas)
- [ ] Update Gemini API key (production quota)
- [ ] Build frontend: `npm run build`
- [ ] Test build locally: `serve -s build`

### Pre-Launch Checklist
- [ ] Backend deployed and running
- [ ] Frontend deployed and accessible
- [ ] MongoDB production instance verified
- [ ] Gemini API key active
- [ ] SDK script URL configured
- [ ] CORS enabled for production domain
- [ ] Test /health endpoint
- [ ] Test /api/chat endpoint with curl
- [ ] Test full chat flow in production
- [ ] Test appointment booking
- [ ] Mobile responsiveness verified
- [ ] Error scenarios tested
- [ ] Logging configured
- [ ] Monitoring setup (Sentry, etc.)

## Phase 9: Common Tasks

### Task: Change Bot Greeting
Where: `frontend/src/components/MessageList/MessageList.js`
Find: "empty-state" section
Change: The text in `<p>` tags

### Task: Change Primary Color
Where: Multiple CSS files
Search: `#007bff` (primary blue)
Replace with: Your color

### Task: Update System Prompt
Where: `backend/src/utils/constants.js`
Find: `VETERINARY_SYSTEM_PROMPT`
Edit: The prompt text

### Task: Add New Booking Field
1. Add field to `backend/src/models/Appointment.js`
2. Update state machine in `appointmentService.js`
3. Add validation if needed
4. Test booking flow

### Task: Change Widget Position
Where: `sdk/chatbot.js`
Find: `iframe.style.bottom`, `iframe.style.right`
Change: Values for new position

## Phase 10: Documentation Reading (Reference)

### Keep These Handy
- [ ] QUICK_REF.md (command lookup)
- [ ] backend/README.md (backend reference)
- [ ] frontend/README.md (frontend reference)

### Reference for Specific Tasks
- [ ] INTEGRATION.md (for deployment)
- [ ] ARCHITECTURE.md (for understanding design)
- [ ] VISUAL_GUIDE.md (for diagrams)

## Phase 11: Communication & Support

### Getting Help
- [ ] Check relevant README.md
- [ ] Check ARCHITECTURE.md
- [ ] Google error message
- [ ] Check GitHub issues
- [ ] Ask team member

### Reporting Issues
When reporting a bug, include:
- [ ] Step to reproduce
- [ ] Expected behavior
- [ ] Actual behavior
- [ ] Error message (if any)
- [ ] Environment (Node version, OS, etc.)
- [ ] Backend/frontend/both?

## Phase 12: Next Steps

### Immediate (Day 1)
- [ ] Complete all of Phase 1-3
- [ ] Get the app running locally
- [ ] Understand the basic flow

### Short-term (Week 1)
- [ ] Complete Phase 4-5
- [ ] Modify something (color, text, endpoint)
- [ ] Get comfortable with the codebase

### Medium-term (Month 1)
- [ ] Deploy to staging
- [ ] Set up monitoring
- [ ] Deploy to production
- [ ] Monitor for issues

### Long-term
- [ ] Implement custom features
- [ ] Maintain and improve
- [ ] Train other developers

## Quick Command Reference

```bash
# Backend
cd backend
npm install
npm run dev  # Development with hot reload
npm start    # Production
npm test     # Run tests (if added)

# Frontend
cd frontend
npm install
npm start    # Development with hot reload
npm run build # Production build

# MongoDB
mongod       # Start local MongoDB
mongo        # Connect to MongoDB

# Testing
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"sessionId":"test","message":"hi","context":{}}'

# Git
git clone <repo>
git add .
git commit -m "message"
git push
```

## Validation Checklist

After completing all phases, verify:

- [ ] Can start all services locally
- [ ] Can access chatbot at http://localhost:3000
- [ ] Can send messages and get responses
- [ ] Can complete appointment booking
- [ ] Understand code structure
- [ ] Can find and modify files
- [ ] Can debug basic issues
- [ ] Understand deployment process
- [ ] Know where to find answers

If all checked ✓, you're ready to contribute!

## Time Estimates

| Phase | Estimated Time | Can Skip? |
|-------|----------------|-----------|
| 1 | 1-2 hours | No - foundational |
| 2 | 30 minutes | No - required to run |
| 3 | 30 minutes | No - verification |
| 4 | 1-2 hours | Maybe - if just deploying |
| 5 | Varies | Maybe - if not modifying |
| 6 | Reference | Keep handy |
| 7 | 1-2 hours | Recommended |
| 8 | 1-2 hours | Yes - if not deploying |
| 9 | Reference | Keep handy |
| 10 | Reference | Keep handy |
| 11 | Reference | Keep handy |
| 12 | Varies | Self-driven |

**Total Minimum: 3-4 hours to be productive**
**Total Complete: 6-8 hours to be fully onboarded**

---

**Follow this checklist to get from zero to productive quickly!** ✅
