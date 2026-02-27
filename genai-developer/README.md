# GenAI Developer - Complete Guide

A comprehensive guide to Generative AI development for SDE-1 interviews, covering fundamentals, LLMs, RAG, embeddings, and practical implementations.

## 📚 Table of Contents

### Basics
1. [AI/ML Foundations](./basics/01-ai-ml-foundations.js) - AI vs ML vs DL vs GenAI, supervised/unsupervised, training/inference
2. [NLP Foundations](./basics/02-nlp-foundations.js) - Tokenization, embeddings, attention, transformers, context windows

### LLMs
1. [LLM Concepts](./llms/01-llm-concepts.js) - What are LLMs, pre-training vs fine-tuning, popular models, parameters
2. [Prompt Engineering](./llms/02-prompt-engineering.js) - Zero-shot, few-shot, CoT, system/user prompts, injection prevention

### Embeddings & Vector DBs
1. [Embeddings](./embeddings-vectordb/01-embeddings.js) - What are embeddings, text to vector, similarity search
2. [Vector Databases](./embeddings-vectordb/02-vector-databases.js) - FAISS, Pinecone, Chroma, Weaviate

### RAG
1. [RAG Fundamentals](./rag/01-rag-fundamentals.js) - What is RAG, why needed, RAG vs fine-tuning
2. [RAG Implementation](./rag/02-rag-implementation.js) - Complete implementation, chunking, optimization

### Fine-Tuning
1. [Fine-Tuning Basics](./fine-tuning/01-fine-tuning-basics.js) - When to use, LoRA, risks, costs

### Agents
1. [AI Agents](./agents/01-ai-agents.js) - What are agents, tool calling, frameworks
2. [LangChain Deep Dive](./agents/02-langchain-deep-dive.py) - LangChain framework (Python)
3. [LangGraph Deep Dive](./agents/03-langraph-deep-dive.py) - LangGraph for state machines (Python)
4. [LangChain.js Examples](./agents/04-langchain-examples.js) - LangChain.js for JavaScript

### Backend Integration
1. [OpenAI API](./backend-integration/01-openai-api.js) - API setup, streaming, error handling, Express.js

### Data Handling
1. [Document Loaders](./data-handling/01-document-loaders.js) - PDF, CSV, HTML loaders, preprocessing

### Security
1. [Security Basics](./security/01-security-basics.js) - Prompt injection, PII handling, output moderation

### Use Cases
1. [Common Use Cases](./use-cases/01-common-use-cases.js) - Chatbot, resume parser, code assistant, FAQ bot

### Interview
1. [Interview Questions](./interview/01-interview-questions.js) - Common SDE-1 GenAI interview questions

### Projects (Complete Mini Projects 🚀)
1. [RAG Chatbot](./projects/01-rag-chatbot/) - Complete document Q&A system
2. [AI Agent with Tools](./projects/02-ai-agent-tools/) - Function calling agent
3. [Streaming Chat App](./projects/03-streaming-chat-app/) - Next.js streaming chat
4. [Projects Overview](./projects/README.md) - All projects guide

---

## 🎯 SDE-1 Focus Areas

### Must Know (⭐⭐⭐)
- **RAG**: Most important real-world pattern
- **Prompt Engineering**: Zero-shot, few-shot, system prompts
- **Embeddings**: Semantic search, vector similarity
- **LLM Concepts**: Temperature, top-p, context windows
- **Backend Integration**: OpenAI API, streaming, error handling

### Good to Know (⭐⭐)
- **Vector Databases**: Pinecone, Chroma basics
- **Agents**: Tool calling, function calling
- **LangChain**: Framework for building LLM apps (Python)
- **LangGraph**: State machines for complex agents (Python)
- **Security**: Prompt injection, PII handling
- **Fine-Tuning**: When to use, LoRA concept

### Bonus (⭐)
- **Advanced RAG**: Hybrid search, reranking
- **LangGraph**: Complex agent workflows
- **MLOps**: Deployment, monitoring

## 📝 Note on LangChain & LangGraph

**Important**: LangChain and LangGraph are primarily **Python libraries**.

- **LangChain**: Most popular framework for LLM applications
  - Python: Full-featured, mature
  - JavaScript: LangChain.js available (less features)
  - Use Python for production agents

- **LangGraph**: State machines for complex agents
  - Python-only (no JS version)
  - Use for complex workflows, cycles, human-in-the-loop

**For JavaScript developers:**
- Use LangChain.js for simpler workflows
- For complex agents, consider Python backend
- Or use OpenAI Function Calling directly in JS

---

## 🔑 Key Concepts

### RAG (Most Important!)
- **What**: Retrieval + Generation
- **Why**: Access to latest info, reduce hallucinations
- **How**: Load → Chunk → Embed → Store → Query → Retrieve → Generate
- **Use**: Q&A over documents, knowledge bases

### Prompt Engineering
- **Zero-shot**: No examples
- **Few-shot**: Provide examples
- **CoT**: Show reasoning steps
- **System prompt**: Sets behavior
- **User prompt**: Actual request

### Embeddings
- **What**: Vector representations of text
- **Use**: Semantic search, similarity
- **Models**: OpenAI embeddings, sentence transformers

---

## 💡 Common Use Cases

1. **Chatbot over Documents** - RAG system (See [RAG Chatbot Project](./projects/01-rag-chatbot/))
2. **Resume Parser** - Extract structured data
3. **Code Assistant** - GPT-4 with code context
4. **FAQ Bot** - RAG with FAQ documents
5. **Customer Support** - RAG + conversation
6. **Recommendations** - Embedding-based similarity
7. **AI Agents with Tools** - Function calling (See [AI Agent Project](./projects/02-ai-agent-tools/))
8. **Streaming Chat** - Real-time AI chat (See [Streaming Chat Project](./projects/03-streaming-chat-app/))

## 🚀 Complete Mini Projects

We've created **3 complete, production-ready mini projects** that you can run and learn from:

### 1. RAG Chatbot
Complete document Q&A system demonstrating:
- Document ingestion and chunking
- Embeddings and vector search
- RAG query pipeline
- Full Express.js backend + frontend

**Location**: [`projects/01-rag-chatbot/`](./projects/01-rag-chatbot/)

### 2. AI Agent with Tools
Function calling agent demonstrating:
- OpenAI Function Calling (Tools API)
- Tool registry and execution
- Multi-step agent reasoning
- Interactive chat interface

**Location**: [`projects/02-ai-agent-tools/`](./projects/02-ai-agent-tools/)

### 3. Streaming Chat App
Modern Next.js streaming chat demonstrating:
- Next.js App Router
- Real-time token streaming
- Vercel AI SDK
- TypeScript + Tailwind CSS

**Location**: [`projects/03-streaming-chat-app/`](./projects/03-streaming-chat-app/)

**👉 [See All Projects Guide](./projects/README.md)**

---

## 🚀 Getting Started

### Setup
```bash
npm install openai
# or
pip install openai
```

### Basic Usage
```javascript
const { OpenAIIntegration } = require('./backend-integration/01-openai-api');
const openai = new OpenAIIntegration(process.env.OPENAI_API_KEY);
const response = await openai.complete("What is AI?");
```

---

## 📖 Interview Preparation

### Must Be Able to Explain
- What is RAG and why needed?
- Prompt engineering vs fine-tuning?
- How do embeddings work?
- How to reduce hallucinations?
- How to secure a GenAI app?
- How to handle large documents?

### Must Be Able to Build
- Chatbot over PDFs (RAG)
- Simple Q&A system
- API integration with streaming
- Basic prompt engineering

---

## 🔗 Additional Resources

- [OpenAI Documentation](https://platform.openai.com/docs)
- [LangChain Documentation](https://python.langchain.com/)
- [Pinecone Documentation](https://www.pinecone.io/learn/)
- [RAG Papers](https://arxiv.org/abs/2005.11401)

---

**Happy Learning! 🚀**
