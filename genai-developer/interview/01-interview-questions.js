/**
 * ============================================
 * GENAI INTERVIEW QUESTIONS (SDE-1 LEVEL)
 * ============================================
 * 
 * Common interview questions with answers
 */

class GenAIInterviewQuestions {
  static questions = {
    'What is RAG and why is it needed?': {
      answer: `RAG (Retrieval Augmented Generation) combines retrieval with generation.
Why needed:
- LLMs have knowledge cutoff dates
- LLMs can hallucinate
- LLMs don't have access to private documents
- RAG provides accurate, up-to-date information from documents`
    },
    'Prompt engineering vs fine-tuning?': {
      answer: `Prompt Engineering:
- Faster to implement
- No training needed
- Easy to update
- Good for most use cases

Fine-tuning:
- More expensive
- Takes time to train
- Hard to update
- Good for specific formats/styles`
    },
    'How do embeddings work?': {
      answer: `Embeddings convert text to dense vectors.
- Similar texts have similar vectors
- Use cosine similarity to find similar texts
- Used for semantic search, recommendations, RAG`
    },
    'How to reduce hallucinations?': {
      answer: `1. Use RAG to ground answers in documents
2. Use lower temperature for more deterministic output
3. Ask model to cite sources
4. Validate outputs
5. Use system prompts to set boundaries`
    },
    'How to secure a GenAI app?': {
      answer: `1. Sanitize user input (prevent prompt injection)
2. Redact PII from inputs/outputs
3. Moderate outputs
4. Use rate limiting
5. Log and monitor all interactions
6. Set clear system prompts`
    },
    'How to handle large documents?': {
      answer: `1. Chunk documents into smaller pieces
2. Store chunks in vector database
3. Use RAG to retrieve relevant chunks
4. Process in batches if needed
5. Use models with larger context windows`
    },
    'Temperature vs top-p?': {
      answer: `Temperature:
- Controls randomness (0=deterministic, 1=creative)
- Affects all tokens
- Simpler to understand

Top-p:
- Controls diversity via probability mass
- More controlled
- Often more predictable

Use one or the other, not both`
    },
    'What is LangChain and when to use it?': {
      answer: `LangChain: Framework for building LLM applications

Key Components:
- Chains: Connect LLM with other components
- Agents: LLMs that can use tools
- Memory: Conversation history
- Tools: External functions agents can call

When to use:
- Building complex LLM workflows
- Need tool-using agents
- RAG systems
- Production applications

Note: Primarily Python, but LangChain.js exists for JavaScript`
    },
    'LangChain vs LangGraph?': {
      answer: `LangChain:
- Simpler workflows
- Linear chains
- Good for: RAG, simple agents, sequential processing
- Python and JavaScript

LangGraph:
- Complex workflows
- State machines
- Cycles and loops
- Human-in-the-loop
- Good for: Complex agents, multi-step reasoning, approval workflows
- Python only

Use LangChain for most cases, LangGraph for complex stateful agents`
    },
    'How do agents work with tools?': {
      answer: `Agent Tool Flow:
1. User asks question
2. LLM (agent) analyzes question
3. LLM decides which tool to use
4. Tool executes (API call, calculation, etc.)
5. LLM uses tool result to answer

Example: "What's the weather in SF?"
- Agent calls weather API tool
- Gets weather data
- Formats response for user

Frameworks: LangChain, LangGraph make this easier`
    }
  };
}

export { GenAIInterviewQuestions };
