# Portfolio RAG Chat System 🤖

## ✅ What's Been Implemented

Your portfolio now has an **AI-powered chatbot** using **RAG (Retrieval-Augmented Generation)** technology!

### Features:
- 🎯 **Smart Context Retrieval** - Finds relevant information from your portfolio
- 💬 **Natural Conversations** - Answers questions about your projects, skills, education, and experience
- 🎨 **Beautiful UI** - Floating chat button with modern design matching your portfolio
- ⚡ **Fast Responses** - Uses intelligent keyword matching for instant answers
- 📱 **Mobile Responsive** - Works perfectly on all devices
- 🚀 **Zero Backend Required** - Runs entirely in the browser

## 📁 Files Created

1. **`portfolio-knowledge.json`** - Complete knowledge base with all your portfolio information
2. **`rag-engine.js`** - RAG engine for context retrieval and similarity search
3. **`chat-api.js`** - API handler with Gemini integration + fallback responses
4. **`chat-widget-styles.html`** - Standalone styles reference (for documentation)
5. **`index2.html`** - Updated with integrated chat widget

## 🚀 How to Use

### Current Setup (No API Key Needed):
The chat is **ready to use immediately** with intelligent fallback responses!

1. Open `index2.html` in your browser
2. Click the floating purple chat button (bottom-right)
3. Ask questions like:
   - "Tell me about your projects"
   - "What are your technical skills?"
   - "What's your education background?"
   - "Tell me about your experience"

### How It Works:

```
User Question → RAG Engine finds relevant context → Smart response generation
```

**Example:**
- User: "What projects have you built?"
- RAG Engine: Retrieves project data from knowledge base
- Response: Lists Smart Tourist Safety System, Blog Platform, and Salary Prediction with details

## 🔧 Optional: Enable Real AI (Gemini API)

Want even better responses? Enable Google Gemini AI:

### Step 1: Get Free API Key
1. Visit: https://makersuite.google.com/app/apikey
2. Sign in with Google
3. Create a new API key (FREE tier available)

### Step 2: Add API Key to Code

In `index2.html`, find this section (around line 2000+):

```javascript
// Optional: Allow API key setup for Gemini
// Uncomment and modify if you want to enable real Gemini API
/*
function setupAPIKey() {
  const apiKey = prompt('Enter your Gemini API key...');
  ...
}
*/
```

**Uncomment that code**, then:
1. Reload the page
2. It will prompt for your API key
3. Enter the key from Google AI Studio
4. Chat will now use Gemini AI for responses!

### Alternative: Hardcode API Key

In `chat-api.js`, line 3:

```javascript
constructor(apiKey = null) {
  this.apiKey = apiKey; // Replace null with 'YOUR_API_KEY_HERE'
  ...
}
```

⚠️ **Security Note:** Don't hardcode API keys in production! Use environment variables or a backend proxy.

## 📊 Knowledge Base

The chat knows about:
- ✅ Personal info (name, title, tagline, about)
- ✅ All 3 projects (Tourist Safety, Blog Platform, Salary Prediction)
- ✅ Education (B.E. and HSC)
- ✅ Skills (Frontend, Backend, Database, ML, AI)
- ✅ Certificates (3 certifications)
- ✅ Journey milestones
- ✅ Experience (PhobosQ internship)

## 🎨 Customization

### Change Chat Colors:
Edit the CSS variables in `index2.html`:

```css
.chat-button {
  background: linear-gradient(135deg, var(--accent), #3fc9ff);
  /* Change colors here */
}
```

### Modify Quick Questions:
Find this section in `index2.html`:

```html
<button class="quick-question-btn" data-question="Your custom question">
  💼 Your custom question
</button>
```

### Update Knowledge Base:
Edit `portfolio-knowledge.json` to add/modify:
- New projects
- Additional skills
- Certificates
- Experience

The chat will automatically use the updated information!

## 🐛 Troubleshooting

### Chat not opening?
- Check browser console (F12) for errors
- Ensure all files are in the same directory
- Try hard refresh (Ctrl+Shift+R)

### No responses?
- Verify `portfolio-knowledge.json` loaded (check console)
- Check that `rag-engine.js` and `chat-api.js` are loaded

### Slow responses?
- Normal! Typing indicator shows thinking time
- If using Gemini API, check your internet connection

## 🔮 Future Enhancements

Want to take it further?

1. **Add Voice Input** - Use Web Speech API
2. **Export Conversations** - Download chat history
3. **Multi-language Support** - Translate responses
4. **Sentiment Analysis** - Detect user intent
5. **Backend Integration** - Connect to your own API

## 📝 How RAG Works

```
┌─────────────┐
│ User Query  │
└──────┬──────┘
       │
       ▼
┌─────────────────────┐
│ RAG Engine          │
│ - Chunks knowledge  │
│ - Finds similar     │
│ - Returns context   │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│ Response Generator  │
│ - Uses context      │
│ - Creates answer    │
└──────┬──────────────┘
       │
       ▼
┌─────────────┐
│ AI Response │
└─────────────┘
```

## 🎉 You're All Set!

Your portfolio now has:
- ✅ Intelligent chat assistant
- ✅ RAG-powered context retrieval
- ✅ Beautiful, responsive UI
- ✅ Ready for Gemini AI (optional)
- ✅ Zero backend required

**Try it out now!** Open your portfolio and start chatting! 🚀

---

**Questions or issues?** Check the browser console or modify the code as needed!
