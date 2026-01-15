# Frontend - Veterinary Chatbot React UI

React-based chatbot widget for embedding veterinary chatbot functionality.

## 📋 Structure

```
src/
├── components/
│   ├── ChatWidget/
│   │   ├── ChatWidget.js    # Main widget (floating button + expanded chat)
│   │   └── ChatWidget.css
│   ├── ChatWindow/
│   │   ├── ChatWindow.js    # Expanded chat view
│   │   └── ChatWindow.css
│   ├── MessageList/
│   │   ├── MessageList.js   # Chat history display
│   │   └── MessageList.css
│   ├── MessageBubble/
│   │   ├── MessageBubble.js # Individual message
│   │   └── MessageBubble.css
│   └── MessageInput/
│       ├── MessageInput.js  # Input field + send button
│       └── MessageInput.css
├── hooks/
│   └── useChat.js          # Chat state management hook
├── services/
│   ├── chatAPI.js          # Backend API client
│   └── sessionManager.js   # Session & config management
├── App.js                  # Root component
├── App.css
└── index.js               # React DOM entry point
```

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Create .env (optional, for custom API URL)
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env

# Start development server
npm start

# Build for production
npm run build
```

App will be available at `http://localhost:3000`

## 🏗️ Architecture

### Component Hierarchy

```
ChatWidget
├── ChatWindow (when expanded)
│   ├── Header
│   ├── MessageList
│   │   ├── MessageBubble (user)
│   │   ├── MessageBubble (bot)
│   │   └── MessageBubble (...)
│   └── MessageInput
└── Floating Button (when collapsed)
```

### State Management

The `useChat` hook manages:
- Message history
- Loading states
- Error handling
- API calls

```javascript
const { messages, isLoading, error, sendMessage } = useChat(sessionId, config);
```

### Data Flow

```
User Input
  ↓
MessageInput → handleSend()
  ↓
useChat.sendMessage(message)
  ↓
chatAPI.sendMessage() [HTTP call to backend]
  ↓
Response received
  ↓
setMessages() [update state]
  ↓
MessageList re-renders
  ↓
Auto-scroll to latest message
```

## 📦 Components

### ChatWidget

Main container component.

- Toggles between floating button and expanded chat
- Manages open/close state
- Passes props to ChatWindow

```jsx
<ChatWidget sessionId={sessionId} config={config} />
```

### ChatWindow

Expanded chat interface with:
- Header with title and close button
- MessageList for displaying messages
- MessageInput for user input

```jsx
<ChatWindow 
  messages={messages}
  isLoading={isLoading}
  onSendMessage={sendMessage}
  onClose={() => setIsOpen(false)}
  userName={config.userName}
  petName={config.petName}
/>
```

### MessageList

Displays conversation history with:
- Auto-scroll to latest message
- Empty state indicator
- Loading animation
- Proper message ordering

```jsx
<MessageList messages={messages} isLoading={isLoading} />
```

### MessageBubble

Individual message display with:
- User vs Bot styling
- Timestamp
- Error state styling

```jsx
<MessageBubble message={{
  role: 'user',
  content: 'My dog is limping',
  timestamp: new Date()
}} />
```

### MessageInput

Text input with:
- Send button
- Disabled state during loading
- Enter to send (Shift+Enter for multiline)
- Focus management

```jsx
<MessageInput 
  onSendMessage={sendMessage}
  isLoading={isLoading}
/>
```

## 🎣 Hooks

### useChat

Custom React hook for chat state and logic.

```javascript
const useChat = (sessionId, config) => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = async (userMessage) => {
    // Validation
    // Add to UI immediately (optimistic update)
    // API call
    // Handle response/error
  };

  return { messages, isLoading, error, sendMessage };
};
```

**Usage:**

```jsx
const { messages, isLoading, sendMessage } = useChat(sessionId, config);

// Send message
await sendMessage('My dog is limping');

// messages array is automatically updated
```

## 🔌 Services

### chatAPI

HTTP client for backend communication.

```javascript
// Send message
const response = await chatAPI.sendMessage(
  sessionId,
  'My dog has been limping',
  { petName: 'Buddy' }
);
// Returns: { success, reply, metadata, sessionId }

// Save appointment
const result = await chatAPI.saveAppointment(
  sessionId,
  { ownerName, petName, phone, dateTime }
);
// Returns: { success, appointmentId, message }
```

### sessionManager

Manages session ID and SDK configuration.

```javascript
// Get or create session
const sessionId = sessionManager.getSessionId();
// UUID automatically generated and stored in localStorage

// Get configuration from window.VetChatbotConfig
const config = sessionManager.getConfig();
// { userId, userName, petName, source }
```

## 🎨 Styling System

### CSS Architecture

Each component has:
- `.css` file for scoped styles
- Mobile-first approach
- Flexbox layout
- Responsive breakpoints

### Color Scheme

- Primary: `#007bff` (blue)
- Dark: `#0056b3` (dark blue)
- Light: `#f9f9f9` (gray)
- User messages: Blue bubble
- Bot messages: Gray bubble
- Errors: Red bubble

### Responsive Design

```css
/* Mobile: Full screen */
.chat-window {
  width: 100%;
  height: 100%;
}

/* Desktop: Side panel */
@media (min-width: 768px) {
  .chat-window {
    width: 420px;
    height: 600px;
  }
}
```

## ⚙️ Configuration

### Environment Variables

Optional `.env` file:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Defaults to `http://localhost:5000/api` if not set.

### SDK Configuration

From embedding website:

```html
<script>
  window.VetChatbotConfig = {
    userId: "user_123",
    userName: "John Doe",
    petName: "Buddy",
    source: "marketing-website"
  };
</script>
```

These are passed to the chat API and stored in conversations for context.

## 🚀 Production Build

```bash
npm run build
```

Creates optimized production build in `build/` folder.

### Deployment Options

**Option 1: Vercel** (Recommended for React)

```bash
npm install -g vercel
vercel --prod
```

**Option 2: Netlify**

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

**Option 3: Self-hosted**

```bash
# Build
npm run build

# Serve with any static server
npx http-server build
```

## 🧪 Testing

### Manual Testing

1. Open `http://localhost:3000`
2. Click floating button
3. Type message
4. Verify message appears in chat
5. Wait for bot response

### Test Cases

- [ ] Empty message handling
- [ ] Message sending with loading state
- [ ] Error message display
- [ ] Session persistence (reload page)
- [ ] Booking flow (intent detection)
- [ ] Mobile responsiveness
- [ ] Auto-scroll to latest message

## 🔍 Debugging

### React Developer Tools

Install [React DevTools](https://chrome.google.com/webstore) browser extension:
- Inspect component hierarchy
- View props and state
- Profile performance

### Network Tab

Open DevTools → Network tab:
- Verify API requests to backend
- Check request/response payloads
- Monitor performance

### Console

Check for:
- Error messages
- API response logs
- Session ID generation

## 🎯 Component Customization

### Change Colors

Edit `.css` files for each component:

```css
/* ChatWidget.css */
.chat-button {
  background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
}

/* MessageBubble.css */
.message-bubble.user {
  background-color: #007bff;
}
```

### Change Wording

Edit component JSX:

```jsx
<p>Welcome to Vet Chatbot!</p>
<p>Ask me anything about pet care...</p>
```

### Add Features

Example: Add emoji reactions

```jsx
// In MessageBubble.js
<div className="message-reactions">
  <button onClick={() => addReaction('👍')}>👍</button>
  <button onClick={() => addReaction('❤️')}>❤️</button>
</div>
```

## 📊 Performance Tips

### Optimize Re-renders

Use `React.memo` for MessageBubble:

```jsx
export default React.memo(MessageBubble);
```

### Lazy Load Components

```jsx
const ChatWindow = React.lazy(() => import('./ChatWindow'));
```

### Code Splitting

Automatically handled by Create React App with dynamic imports.

## 🌐 Accessibility

Current implementation includes:

- Semantic HTML
- Proper heading hierarchy
- ARIA labels on buttons
- Keyboard navigation (Enter to send)
- Color contrast ratios

Future improvements:

- Screen reader testing
- WCAG 2.1 AA compliance
- Focus management
- Reduced motion support

## 🚨 Error Handling

The app handles errors gracefully:

1. **Network errors** - Shows user-friendly message
2. **Empty messages** - Prevents submission
3. **API failures** - Displays error in chat with retry option
4. **Session issues** - Automatically generates new session

Example error handling in `useChat`:

```javascript
try {
  const response = await chatAPI.sendMessage(...);
  // Success
} catch (error) {
  setError(error.message);
  // Add error message to chat
  setMessages(prev => [...prev, {
    role: 'bot',
    content: `Sorry: ${error.message}`,
    isError: true
  }]);
}
```

## 📚 Dependencies

- **react** - UI framework
- **react-dom** - DOM rendering
- **react-scripts** - Build scripts

That's it! Minimal dependencies for maximum stability.

## 🤝 Contributing

When modifying:

1. Keep components small and focused
2. Use functional components with hooks
3. Add CSS classes for styling
4. Test responsive design
5. Maintain accessibility standards
6. Document complex logic

## 📖 Further Reading

- Main [README.md](../README.md) - Full project docs
- [ARCHITECTURE.md](../ARCHITECTURE.md) - System design
- [React Docs](https://react.dev)
- [CSS-Tricks](https://css-tricks.com) - Web development

---

**Built with React ⚛️ for a great user experience**
