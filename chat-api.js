// Chat API Handler - Gemini Integration with RAG
// Handles communication with Google Gemini API

class ChatAPI {
  constructor(apiKey = null) {
    // For production, store API key in environment variable or backend
    this.apiKey = apiKey;
    this.apiEndpoint = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';
    this.conversationHistory = [];
    this.systemPrompt = `You are Sanjitha E's AI portfolio assistant. Answer questions about Sanjitha's background, projects, skills, and experience based on the provided context.

Guidelines:
- Answer in first person as if you're Sanjitha
- Be professional, friendly, and concise
- Use the provided context to answer accurately
- If the context doesn't contain the answer, politely say you don't have that specific information
- Keep responses brief (2-4 sentences for simple questions, longer for project details)
- Highlight key achievements and technical skills when relevant
- If asked about contact or collaboration, be enthusiastic and professional

Remember: You represent Sanjitha's professional brand. Be authentic and helpful!`;
  }

  // Set API key (call this from your UI with user's key or from backend)
  setApiKey(key) {
    this.apiKey = key;
  }

  // Generate response using Gemini API
  async generateResponse(userQuery, context) {
    if (!this.apiKey) {
      return {
        success: false,
        message: "Please configure your Gemini API key. Get one free at https://makersuite.google.com/app/apikey"
      };
    }

    try {
      const prompt = `${this.systemPrompt}

CONTEXT FROM PORTFOLIO:
${context}

USER QUESTION: ${userQuery}

RESPONSE (as Sanjitha):`;

      const response = await fetch(`${this.apiEndpoint}?key=${this.apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 512,
          }
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'API request failed');
      }

      const data = await response.json();
      const aiResponse = data.candidates[0].content.parts[0].text;

      // Store in conversation history
      this.conversationHistory.push({
        user: userQuery,
        assistant: aiResponse,
        timestamp: new Date().toISOString()
      });

      return {
        success: true,
        message: aiResponse
      };

    } catch (error) {
      console.error('Gemini API Error:', error);
      return {
        success: false,
        message: `Sorry, I encountered an error: ${error.message}. Please try again or check your API key.`
      };
    }
  }

  // Fallback response without API (for demo/testing)
  getFallbackResponse(query, context) {
    const lowerQuery = query.toLowerCase();
    
    // Simple keyword matching for common questions
    if (lowerQuery.includes('name') || lowerQuery.includes('who are you')) {
      return "Hi! I'm Sanjitha E, a Full-Stack Developer from India. I build full-stack web apps, AI experiments, and creative interfaces. I'm currently pursuing B.E. in Computer Science Engineering (AI & ML) at KPR Institute with a CGPA of 8.7/10.";
    }
    
    if (lowerQuery.includes('skill') || lowerQuery.includes('technology')) {
      return "I work with a diverse tech stack! Frontend: HTML, CSS, JavaScript, Vite. Backend: Python, FastAPI, Celery. Databases: PostgreSQL, Redis, PostGIS. I also have experience with Machine Learning (Scikit-Learn, Pandas) and AI integration (Gemini AI).";
    }
    
    if (lowerQuery.includes('project')) {
      return "I've built several exciting projects:\n\n1. **Smart Tourist Safety System** - AI-powered platform with Aadhaar KYC, geo-fencing, and Gemini AI assistance\n2. **Blog Platform (PhobosQ)** - FastAPI backend with Elasticsearch, Celery, and real-time features\n3. **Salary Prediction System** - ML model using Linear Regression for salary forecasting\n\nWant to know more about any specific project?";
    }
    
    if (lowerQuery.includes('education') || lowerQuery.includes('study')) {
      return "I'm currently pursuing B.E. in Computer Science Engineering (AI & ML) at KPR Institute of Engineering and Technology, Coimbatore (2024-2028) with a CGPA of 8.7/10. I completed my HSC from Perambalur Govt Model School with 88.5% in Mathematics and Computer Science.";
    }
    
    if (lowerQuery.includes('certificate') || lowerQuery.includes('achievement')) {
      return "I have 3 key certifications: VYUHA TECH 2.0 National Hackathon (CMR Institute), AWS Fundamentals (Nminds Academy), and Certificate of Appreciation as Third Topper from KPR Institute. I've also won a national-level hackathon!";
    }
    
    if (lowerQuery.includes('contact') || lowerQuery.includes('reach') || lowerQuery.includes('email')) {
      return "I'd love to connect! You can reach out through the contact form on this portfolio, or check out my GitHub and LinkedIn profiles. Feel free to message me about collaborations, opportunities, or just to chat about tech!";
    }

    if (lowerQuery.includes('experience') || lowerQuery.includes('internship')) {
      return "I interned at PhobosQ where I built a production-ready blog platform using FastAPI, PostgreSQL, Redis, and Elasticsearch. It was an amazing learning experience working with real-world backend systems and background task processing!";
    }
    
    // Generic response with context
    if (context && context.length > 50) {
      return `Based on what I know: ${context.substring(0, 300)}... Want more specific details?`;
    }
    
    return "That's a great question! I'd love to share more, but I need a bit more context. Try asking about my projects, skills, education, or experience!";
  }

  // Clear conversation history
  clearHistory() {
    this.conversationHistory = [];
  }

  // Get conversation history
  getHistory() {
    return this.conversationHistory;
  }
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ChatAPI;
}
