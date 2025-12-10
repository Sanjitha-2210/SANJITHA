// RAG Engine for Portfolio Chatbot
// Handles text chunking, similarity search, and context retrieval

class PortfolioRAG {
  constructor() {
    this.knowledge = null;
    this.chunks = [];
    this.embeddings = null;
  }

  // Initialize with knowledge base
  async init() {
    try {
      const response = await fetch('portfolio-knowledge.json');
      this.knowledge = await response.json();
      this.createChunks();
      console.log('✅ RAG Engine initialized with', this.chunks.length, 'chunks');
      return true;
    } catch (error) {
      console.error('❌ Failed to load knowledge base:', error);
      return false;
    }
  }

  // Create searchable text chunks from knowledge base
  createChunks() {
    this.chunks = [];

    // Personal Info chunks
    if (this.knowledge.personal_info) {
      const p = this.knowledge.personal_info;
      this.chunks.push({
        text: `I am ${p.name}, a ${p.title} from ${p.location}. ${p.tagline}. ${p.description}`,
        category: 'personal',
        metadata: { type: 'intro' }
      });
      this.chunks.push({
        text: `About me: ${p.about}`,
        category: 'personal',
        metadata: { type: 'about' }
      });
      this.chunks.push({
        text: `I work on: ${p.work_areas.join(', ')}`,
        category: 'personal',
        metadata: { type: 'work_areas' }
      });
      this.chunks.push({
        text: `My portfolio stats: ${p.stats.projects} projects completed, ${p.stats.certifications} certifications earned, ${p.stats.hackathon_wins} active hackathon win.`,
        category: 'personal',
        metadata: { type: 'stats' }
      });
    }

    // Education chunks
    if (this.knowledge.education) {
      this.knowledge.education.forEach(edu => {
        this.chunks.push({
          text: `Education: ${edu.degree} from ${edu.institution} (${edu.period}). ${edu.cgpa ? `CGPA: ${edu.cgpa}` : ''} ${edu.percentage ? `Percentage: ${edu.percentage}` : ''} ${edu.specialization ? `Specialization: ${edu.specialization}` : ''}`,
          category: 'education',
          metadata: edu
        });
      });
    }

    // Skills chunks
    if (this.knowledge.skills) {
      Object.keys(this.knowledge.skills).forEach(category => {
        this.chunks.push({
          text: `My ${category} skills: ${this.knowledge.skills[category].join(', ')}`,
          category: 'skills',
          metadata: { skillType: category, skills: this.knowledge.skills[category] }
        });
      });
    }

    // Project chunks - detailed
    if (this.knowledge.projects) {
      this.knowledge.projects.forEach(project => {
        // Main project overview
        this.chunks.push({
          text: `Project: ${project.title} (${project.year}). ${project.description}. Technologies: ${project.technologies.join(', ')}`,
          category: 'projects',
          metadata: { projectTitle: project.title, type: 'overview', ...project }
        });
        
        // Project overview detail
        this.chunks.push({
          text: `${project.title} overview: ${project.overview}`,
          category: 'projects',
          metadata: { projectTitle: project.title, type: 'detail' }
        });

        // Project problem statement
        if (project.problem) {
          this.chunks.push({
            text: `Problem solved by ${project.title}: ${project.problem}`,
            category: 'projects',
            metadata: { projectTitle: project.title, type: 'problem' }
          });
        }

        // Project features
        if (project.features) {
          this.chunks.push({
            text: `${project.title} features: ${project.features.join('. ')}`,
            category: 'projects',
            metadata: { projectTitle: project.title, type: 'features' }
          });
        }

        // Project challenges
        if (project.challenges) {
          this.chunks.push({
            text: `Challenges in ${project.title}: ${project.challenges.join('. ')}`,
            category: 'projects',
            metadata: { projectTitle: project.title, type: 'challenges' }
          });
        }

        // Project results
        if (project.results) {
          this.chunks.push({
            text: `Results of ${project.title}: ${project.results.join('. ')}`,
            category: 'projects',
            metadata: { projectTitle: project.title, type: 'results' }
          });
        }
      });
    }

    // Journey chunks
    if (this.knowledge.journey) {
      this.knowledge.journey.forEach(milestone => {
        this.chunks.push({
          text: `Journey milestone in ${milestone.year}: ${milestone.title}. ${milestone.description}`,
          category: 'journey',
          metadata: milestone
        });
      });
    }

    // Certificate chunks
    if (this.knowledge.certificates) {
      this.knowledge.certificates.forEach(cert => {
        this.chunks.push({
          text: `Certificate: ${cert.title} from ${cert.issuer} (${cert.year}). ${cert.description}`,
          category: 'certificates',
          metadata: cert
        });
      });
    }
  }

  // Simple text similarity using keyword matching (lightweight alternative to embeddings)
  calculateSimilarity(query, chunk) {
    const queryTokens = query.toLowerCase().split(/\s+/);
    const chunkTokens = chunk.text.toLowerCase().split(/\s+/);
    
    let matchCount = 0;
    queryTokens.forEach(token => {
      if (chunkTokens.some(chunkToken => chunkToken.includes(token) || token.includes(chunkToken))) {
        matchCount++;
      }
    });
    
    // Normalize by query length
    return matchCount / queryTokens.length;
  }

  // Retrieve relevant chunks for a query
  retrieve(query, topK = 3) {
    // Calculate similarity scores
    const scored = this.chunks.map(chunk => ({
      ...chunk,
      score: this.calculateSimilarity(query, chunk)
    }));

    // Sort by score and return top K
    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, topK)
      .filter(chunk => chunk.score > 0); // Only return chunks with some relevance
  }

  // Get context string for LLM
  getContext(query, topK = 3) {
    const relevantChunks = this.retrieve(query, topK);
    
    if (relevantChunks.length === 0) {
      return 'No specific information found. Please provide a general response based on what you know about Sanjitha.';
    }

    const context = relevantChunks
      .map((chunk, i) => `[${i + 1}] ${chunk.text}`)
      .join('\n\n');
    
    return context;
  }

  // Get all knowledge for initial context
  getAllKnowledge() {
    return this.knowledge;
  }
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PortfolioRAG;
}
