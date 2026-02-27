/**
 * ============================================
 * COMMON GENAI USE CASES
 * ============================================
 * 
 * This file covers:
 * - Chatbot over documents (RAG)
 * - Resume parser
 * - Code assistant
 * - FAQ bot
 * - Customer support AI
 * - Recommendation system
 */

class CommonUseCases {
  // Chatbot over documents
  static chatbotOverDocuments() {
    return {
      description: 'Q&A system over PDFs/documents',
      implementation: 'RAG system',
      components: ['Document loader', 'Vector DB', 'LLM', 'RAG pipeline']
    };
  }

  // Resume parser
  static resumeParser() {
    return {
      description: 'Extract information from resumes',
      implementation: 'LLM with structured output',
      extraction: ['Name', 'Email', 'Skills', 'Experience', 'Education']
    };
  }

  // Code assistant
  static codeAssistant() {
    return {
      description: 'AI-powered coding help',
      features: ['Code generation', 'Code explanation', 'Bug fixing', 'Refactoring'],
      implementation: 'GPT-4 with code context'
    };
  }

  // FAQ bot
  static faqBot() {
    return {
      description: 'Answer frequently asked questions',
      implementation: 'RAG with FAQ documents or fine-tuned model',
      features: ['Semantic search', 'Context-aware answers']
    };
  }
}

export { CommonUseCases };
