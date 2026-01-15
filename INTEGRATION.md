# Vet Chatbot SDK - Integration Guide

How to integrate the Veterinary Chatbot SDK into your website.

## 🚀 Quick Integration (2 minutes)

### Step 1: Add Script Tag

Add this single line to your website's `<head>` or before closing `</body>`:

```html
<script src="https://your-domain.com/sdk/chatbot.js"></script>
```

That's it! A floating chat button will appear in the bottom-right corner.

### Step 2: (Optional) Configure

To pass user information and customize behavior, add before the script tag:

```html
<script>
  window.VetChatbotConfig = {
    userId: "user_123",          // Your user ID
    userName: "John Doe",        // User's name (shown in context)
    petName: "Buddy",            // Pet's name (shown in context)
    source: "my-website"         // Where they came from (for analytics)
  };
  
  // Optional: Set custom app URL (if not default)
  window.VET_CHATBOT_APP_URL = "https://your-domain.com/app";
</script>

<script src="https://your-domain.com/sdk/chatbot.js"></script>
```

Done! The chatbot widget will now have personalized context.

## 📋 Full HTML Example

```html
<!DOCTYPE html>
<html>
<head>
  <title>My Pet Care Website</title>
  <style>
    body { font-family: Arial, sans-serif; }
  </style>
</head>
<body>
  <h1>Welcome to Happy Paws</h1>
  <p>We offer expert veterinary care for your pets.</p>

  <!-- Optional: Configure chatbot -->
  <script>
    window.VetChatbotConfig = {
      userId: "user_" + Date.now(),    // Generate unique ID
      userName: "Pet Owner",            // From login if available
      petName: "Fluffy",
      source: "happypaws-homepage"
    };
    window.VET_CHATBOT_APP_URL = "https://chatbot.happypaws.com";
  </script>

  <!-- Load chatbot -->
  <script src="https://chatbot.happypaws.com/sdk/chatbot.js"></script>

  <!-- Rest of page content -->
  <footer>
    <p>&copy; 2026 Happy Paws Vet Clinic</p>
  </footer>
</body>
</html>
```

## 🔧 Configuration Options

### window.VetChatbotConfig

All fields are optional:

```javascript
{
  userId: String,        // Your internal user ID (for tracking)
  userName: String,      // User's display name
  petName: String,       // Current pet being discussed
  source: String,        // Origin tracking (e.g., "homepage", "blog", "pricing")
  customTheme: Object    // Future: Custom colors, fonts, etc.
}
```

### window.VET_CHATBOT_APP_URL

URL where the React app is hosted:

```javascript
// Defaults to http://localhost:3000 if not set
window.VET_CHATBOT_APP_URL = "https://your-domain.com/chatbot-app";
```

## 🎯 Use Cases

### 1. Homepage Integration

```html
<!-- Show chatbot to all visitors -->
<script>
  window.VetChatbotConfig = {
    source: "homepage"
  };
</script>
<script src="https://domain.com/sdk/chatbot.js"></script>
```

### 2. Logged-In User Context

```html
<script>
  window.VetChatbotConfig = {
    userId: "<?php echo $user->id; ?>",
    userName: "<?php echo $user->name; ?>",
    petName: "<?php echo $user->pet_name; ?>",
    source: "member-dashboard"
  };
</script>
<script src="https://domain.com/sdk/chatbot.js"></script>
```

### 3. Product Page

```html
<script>
  window.VetChatbotConfig = {
    source: "product-page",
    petName: "Generic Dog"  // They can clarify in chat
  };
</script>
<script src="https://domain.com/sdk/chatbot.js"></script>
```

### 4. Blog Article Context

```html
<script>
  window.VetChatbotConfig = {
    source: "blog-cat-nutrition",
    petName: "Cat"  // Hint based on article topic
  };
</script>
<script src="https://domain.com/sdk/chatbot.js"></script>
```

## 📊 Tracking Events

The chatbot automatically tracks:

- **User interactions** - Stored in MongoDB with sessionId
- **Booking conversions** - Saved with full details
- **Chat context** - Preserved with metadata

To access conversation data:

```javascript
// Access MongoDB:
db.conversations.find({ "context.source": "homepage" })
db.appointments.find({ createdAt: { $gte: new Date("2026-01-01") } })
```

## 🌐 Deployment

### Step 1: Deploy Backend

Deploy the Node.js server to your hosting:

```bash
# Build and deploy to your server
cd backend
npm install
npm run build  # if needed
NODE_ENV=production npm start
```

Environment variables:
- `MONGODB_URI` - Your MongoDB connection
- `GEMINI_API_KEY` - Your API key
- `FRONTEND_URL` - Where the React app will be
- `PORT` - Server port (default 5000)

### Step 2: Deploy React App

Build and deploy the React frontend:

```bash
cd frontend
npm run build
# Upload 'build' folder to CDN or web server
```

Or deploy to Vercel (easiest for React):

```bash
vercel --prod
```

### Step 3: Host SDK Script

The SDK loader `sdk/chatbot.js` can be hosted anywhere accessible:

```html
<!-- Option 1: Serve from your backend -->
<script src="https://api.yourdomain.com/sdk/chatbot.js"></script>

<!-- Option 2: Host on CDN -->
<script src="https://cdn.yourdomain.com/chatbot.js"></script>

<!-- Option 3: Include inline (not recommended) -->
<script>
  // Paste contents of chatbot.js here
</script>
```

### Step 4: Update Configuration

In `sdk/chatbot.js`, update the default app URL:

```javascript
const SDK_CONFIG = {
  APP_URL: window.VET_CHATBOT_APP_URL || 'https://chatbot.yourdomain.com',
  // ...
};
```

## 🔒 Security Considerations

### CORS Configuration

The backend should allow requests from your domain:

```javascript
// backend/src/index.js
const cors = require('cors');

app.use(cors({
  origin: ['https://yourdomain.com', 'https://www.yourdomain.com'],
  credentials: true
}));
```

### API Keys

Keep Gemini API key secure:
- Store in `backend/.env` (never in frontend)
- Rotate periodically
- Monitor usage/quotas

### Data Privacy

Conversations stored in MongoDB:
- Implement data retention policy
- Add user data deletion endpoint
- Comply with GDPR/CCPA if needed

## 🚨 Troubleshooting

### "Widget doesn't appear"

1. Check browser console for errors
2. Verify chatbot.js URL is correct
3. Check if JavaScript is enabled
4. Verify backend is running

### "API calls fail"

1. Open DevTools → Network tab
2. Check request URL matches your backend
3. Verify CORS configuration
4. Check backend logs for errors

### "Responses are slow"

1. Check Gemini API quota
2. Verify MongoDB connection speed
3. Look for bottlenecks in chat service
4. Consider caching responses

### "User data not persisting"

1. Check MongoDB connection
2. Verify sessionId is being generated
3. Look for database save errors in backend logs

## 📈 Analytics Integration

Track chatbot interactions:

```html
<script>
  window.VetChatbotConfig = {
    userId: googleAnalyticsId,
    source: utm_source,
    onChatStart: () => {
      gtag('event', 'chatbot_opened');
    },
    onMessageSent: (message) => {
      gtag('event', 'chatbot_message', {
        message_length: message.length
      });
    },
    onBookingComplete: (appointmentId) => {
      gtag('event', 'chatbot_booking', {
        appointment_id: appointmentId
      });
    }
  };
</script>
```

(Note: Requires backend updates to support callbacks)

## 🎨 Customization

### Change Widget Position

Modify `sdk/chatbot.js`:

```javascript
// Change from bottom-right to bottom-left
iframe.style.right = 'auto';
iframe.style.left = '0';
```

### Change Button Color

Modify `frontend/src/components/ChatWidget/ChatWidget.css`:

```css
.chat-button {
  background: linear-gradient(135deg, #your-color-1, #your-color-2);
}
```

### Add Logo/Branding

Customize `ChatWindow` header in `frontend/src/components/ChatWindow/ChatWindow.js`:

```jsx
<div className="chat-header-logo">
  <img src="your-logo.png" alt="Logo" />
</div>
```

## 🤝 Multi-Domain Support

To deploy on multiple websites:

1. Deploy React app once to central domain
2. Adjust CORS in backend to allow multiple origins:

```javascript
const corsOptions = {
  origin: function (origin, callback) {
    const allowedOrigins = [
      'https://site1.com',
      'https://site2.com',
      'https://site3.com'
    ];
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('CORS not allowed'));
    }
  }
};
app.use(cors(corsOptions));
```

3. Load SDK from central location on each site:

```html
<!-- site1.com -->
<script src="https://chatbot.central.com/sdk/chatbot.js"></script>

<!-- site2.com -->
<script src="https://chatbot.central.com/sdk/chatbot.js"></script>
```

## 📞 Support Integration

Future enhancement: Connect to support ticketing:

```javascript
// Example: Save conversation to support system
window.VetChatbotConfig = {
  onBookingComplete: async (appointmentData) => {
    // Send to your support system
    await fetch('/api/create-support-ticket', {
      method: 'POST',
      body: JSON.stringify(appointmentData)
    });
  }
};
```

## ✅ Pre-Launch Checklist

- [ ] Backend deployed and running
- [ ] React app deployed and accessible
- [ ] SDK chatbot.js accessible at correct URL
- [ ] MongoDB connection verified
- [ ] Gemini API key configured
- [ ] CORS enabled for your domain
- [ ] API responses tested with curl
- [ ] Chat flow tested end-to-end
- [ ] Booking flow tested
- [ ] Mobile responsiveness verified
- [ ] Error messages tested
- [ ] Analytics/tracking configured
- [ ] Security review completed
- [ ] Documentation updated

## 📚 Next Steps

1. **Monitor** - Track usage and user feedback
2. **Iterate** - Improve based on usage patterns
3. **Enhance** - Add features like email confirmations
4. **Scale** - Add capacity as traffic grows

---

For questions or issues, refer to:
- Main [README.md](../README.md)
- [ARCHITECTURE.md](../ARCHITECTURE.md)
- Backend [README.md](../backend/README.md)
- Frontend [README.md](../frontend/README.md)
