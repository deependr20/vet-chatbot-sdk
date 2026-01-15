# Quick Share Guide - Vet Chatbot SDK

## For Other Domains (Copy This)

Share this with anyone who wants to embed the chatbot on their website:

---

### **Simplest Way (2 lines of code)**

Add this to your website HTML (before `</body>`):

```html
<script src="https://YOUR_DOMAIN.com/chatbot.js"></script>
<script>
  window.VetChatbotConfig = {
    userId: "user_" + Date.now(),
    userName: "Guest",
    source: "my-website"
  };
</script>
```

Replace `YOUR_DOMAIN.com` with the actual domain hosting the chatbot.

---

### **That's It!**

The chatbot will automatically:
- ✅ Load as a floating widget
- ✅ Appear in bottom-right corner
- ✅ Connect to your backend
- ✅ Save chat history to database

---

### **Customization**

```javascript
window.VetChatbotConfig = {
  userId: "user_123",              // Unique user identifier
  userName: "John Doe",            // User's name (optional)
  petName: "Buddy",                // Pet name (optional)
  source: "marketing-website"      // Where it's embedded (optional)
};
```

---

### **Examples for Different Platforms**

**Plain HTML:**
```html
<script src="https://your-domain.com/chatbot.js"></script>
<script>window.VetChatbotConfig = { userId: "user_1" };</script>
```

**React:**
```jsx
useEffect(() => {
  const script = document.createElement('script');
  script.src = 'https://your-domain.com/chatbot.js';
  document.body.appendChild(script);
  window.VetChatbotConfig = { userId: "user_react" };
}, []);
```

**WordPress (in functions.php):**
```php
add_action('wp_footer', function() {
  echo '<script src="https://your-domain.com/chatbot.js"></script>';
  echo '<script>window.VetChatbotConfig={userId:"wp_user"};</script>';
});
```

**Shopify (in theme.liquid):**
```liquid
<script src="https://your-domain.com/chatbot.js"></script>
<script>
  window.VetChatbotConfig = {
    userId: "{{ customer.id }}",
    userName: "{{ customer.first_name }}"
  };
</script>
```

---

### **Troubleshooting**

| Problem | Solution |
|---------|----------|
| Widget not appearing | Check script URL is correct; check browser console (F12) |
| Messages not sending | Verify backend is running; check network tab in DevTools |
| CORS error | Contact support; may need to add domain to whitelist |
| Slow loading | Host on CDN for faster delivery |

---

### **Support**

For detailed setup and deployment instructions, see:
- `SDK_DEPLOYMENT.md` — Full deployment guide
- `example-website.html` — Complete working example
- `EMBED_SCRIPT.html` — Code snippets for different platforms

---

### **Next Steps**

1. **Deploy your backend** (Node.js API)
2. **Deploy your frontend** (React app)
3. **Host the SDK script** (chatbot.js)
4. **Share this guide** with others
5. **They add 2 lines of code** to their website

Done! 🚀
