# Vet Chatbot SDK - Deployment Guide

This guide explains how to embed the Vet Chatbot on any external website.

---

## **Quick Start (Copy-Paste)**

Add these 2 lines to any website's HTML (just before `</body>`):

```html
<!-- Vet Chatbot Widget -->
<script src="https://your-chatbot-domain.com/chatbot.js"></script>
<script>
  window.VetChatbotConfig = {
    userId: "user_" + Date.now(),
    userName: "Guest",
    petName: "Pet",
    source: "external-website"
  };
</script>
```

That's it! The chatbot will appear as a floating widget in the bottom-right corner.

---

## **Setup Instructions**

### **Step 1: Deploy Your Backend**
Host your Node.js backend on a server (AWS, Heroku, DigitalOcean, etc.):

```bash
cd backend
npm install
# Set real MongoDB URI and Gemini API key in .env
npm start  # or use PM2 for production
```

Backend will run at: `https://your-backend-domain.com`

### **Step 2: Deploy Your Frontend**
Host the React frontend (use Vercel, Netlify, or AWS S3):

```bash
cd frontend
npm install
npm run build
# Deploy the 'build' folder to your hosting
```

Frontend will be at: `https://your-chatbot-domain.com`

### **Step 3: Host the SDK Script**
Copy `sdk/chatbot.js` to your frontend hosting (or CDN):

```
https://your-chatbot-domain.com/chatbot.js
```

### **Step 4: Update CORS**
In `backend/.env`, update:
```
FRONTEND_URL=https://your-chatbot-domain.com
```

---

## **Embed on Any Website**

**Example 1: Simple embed (no user info)**
```html
<script src="https://your-chatbot-domain.com/chatbot.js"></script>
```

**Example 2: With user information**
```html
<script src="https://your-chatbot-domain.com/chatbot.js"></script>
<script>
  window.VetChatbotConfig = {
    userId: "customer_12345",        // Unique user ID
    userName: "John Doe",             // User's name (optional)
    petName: "Buddy",                 // Pet name (optional)
    source: "my-website"              // Where widget is embedded (optional)
  };
</script>
```

**Example 3: WordPress**
```php
<?php
// In your WordPress theme or plugin footer
echo '<script src="https://your-chatbot-domain.com/chatbot.js"></script>';
echo '<script>
  window.VetChatbotConfig = {
    userId: "wp_user_' . get_current_user_id() . '",
    userName: "' . wp_get_current_user()->display_name . '",
    source: "wordpress"
  };
</script>';
?>
```

**Example 4: React Website**
```jsx
import { useEffect } from 'react';

export function VetChatbot() {
  useEffect(() => {
    // Load SDK script
    const script = document.createElement('script');
    script.src = 'https://your-chatbot-domain.com/chatbot.js';
    script.async = true;
    document.body.appendChild(script);

    // Configure
    window.VetChatbotConfig = {
      userId: "react_user_" + Math.random(),
      userName: "John",
      source: "react-app"
    };
  }, []);

  return null; // Widget renders itself
}
```

---

## **Configuration Options**

| Option | Type | Required | Description |
|--------|------|----------|-------------|
| `userId` | string | No | Unique identifier for user |
| `userName` | string | No | User's display name |
| `petName` | string | No | Pet's name |
| `source` | string | No | Where the widget was embedded (for analytics) |

---

## **Customization**

### **Change Widget Position**
Edit `sdk/chatbot.js` line ~50-60:
```javascript
iframe.style.bottom = '0';    // Distance from bottom
iframe.style.right = '0';     // Distance from right
iframe.style.width = '400px'; // Widget width
iframe.style.height = '600px'; // Widget height
```

### **Change Colors/Theme**
Edit `frontend/src/components/ChatWidget/ChatWidget.css` and rebuild.

### **Custom Domain**
Set environment variable before deploying:
```bash
export VET_CHATBOT_APP_URL=https://your-chatbot-domain.com
```

---

## **Testing**

1. **Locally:**
```html
<script src="http://localhost:3000/chatbot.js"></script>
<script>
  window.VetChatbotConfig = { userId: "test_user" };
</script>
```

2. **Production:**
Replace `http://localhost:3000` with your real domain.

---

## **Troubleshooting**

| Issue | Solution |
|-------|----------|
| Widget doesn't appear | Check browser console for errors; verify domain in CORS |
| Messages not sending | Ensure backend is running and reachable |
| CORS errors | Update `FRONTEND_URL` in backend `.env` |
| Widget loads slowly | Host SDK and frontend on CDN |

---

## **Support**

For issues, check:
- Browser console (F12)
- Backend logs
- Network tab (check API calls)

---

## **License**

MIT - Feel free to embed and customize!
