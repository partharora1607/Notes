# GenAI Mini Projects - Complete Guide

Three complete, production-ready mini projects covering essential GenAI topics for SDE-1 roles.

## 📚 Projects Overview

### 1. RAG Chatbot (`01-rag-chatbot`)
**Complete document Q&A system using RAG**

- Document ingestion and chunking
- Embeddings generation
- Vector similarity search
- Context-augmented generation
- Full Express.js backend + **Enhanced Chat UI**

**Key Concepts**: RAG, embeddings, vector search, chunking strategies

**UI**: Modern chat interface with sidebar for document management

---

### 2. AI Agent with Tools (`02-ai-agent-tools`)
**Function calling agent with multiple tools**

- OpenAI Function Calling (Tools API)
- Tool registry and execution
- Multi-step agent reasoning
- Calculator, weather, search, time, converter tools
- Full Express.js backend + **Enhanced Chat UI**

**Key Concepts**: Function calling, agents, tool orchestration, multi-step reasoning

**UI**: Interactive chat with tool visualization and example questions

---

### 3. Streaming Chat App (`03-streaming-chat-app`)
**Modern Next.js streaming chat application**

- Next.js 14+ App Router
- Real-time token-by-token streaming
- Vercel AI SDK integration
- React `useChat` hook
- TypeScript + Tailwind CSS

**Key Concepts**: Streaming, Next.js App Router, Vercel AI SDK, modern React patterns

**UI**: Beautiful gradient design with real-time streaming

---

## 🎨 UI Features

All projects now include **enhanced, modern chat UIs**:

### RAG Chatbot UI
- ✅ **Sidebar**: Document ingestion panel
- ✅ **Chat Area**: Message bubbles with avatars
- ✅ **Source Display**: Shows which document chunks were used
- ✅ **Stats Dashboard**: Real-time document/chunk/query counts
- ✅ **Responsive**: Works on mobile and desktop
- ✅ **Smooth Animations**: Fade-in messages, loading states

### AI Agent UI
- ✅ **Tool Sidebar**: Lists all available tools
- ✅ **Example Questions**: Quick-start buttons
- ✅ **Tool Visualization**: Shows which tools were used
- ✅ **Chat Interface**: Clean message bubbles
- ✅ **Real-time Updates**: Live tool execution feedback

### Streaming Chat UI
- ✅ **Modern Design**: Gradient backgrounds
- ✅ **Streaming Display**: Token-by-token updates
- ✅ **Loading States**: Animated dots
- ✅ **TypeScript**: Full type safety
- ✅ **Tailwind CSS**: Responsive design

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- OpenAI API key
- Basic knowledge of JavaScript/TypeScript

### Setup Each Project

```bash
# RAG Chatbot
cd 01-rag-chatbot
npm install
cp .env.example .env
# Add OPENAI_API_KEY to .env
npm start
# Open http://localhost:3000 (enhanced UI loads automatically)

# AI Agent
cd 02-ai-agent-tools
npm install
cp .env.example .env
# Add OPENAI_API_KEY to .env
npm start
# Open http://localhost:3001 (enhanced UI loads automatically)

# Streaming Chat
cd 03-streaming-chat-app
npm install
# Create .env.local with OPENAI_API_KEY
npm run dev
# Open http://localhost:3000
```

---

## 📖 Project Details

### 1. RAG Chatbot
**Port**: 3000  
**Tech**: Express.js, OpenAI, In-memory vector store

**UI Features**:
- Document input in sidebar
- Real-time stats display
- Source citations in messages
- Clear all documents button
- Auto-resizing text input

**What you'll build**:
- Document ingestion system
- Vector embeddings pipeline
- Similarity search
- RAG query endpoint
- Enhanced web UI

**Perfect for**: Understanding RAG end-to-end

---

### 2. AI Agent with Tools
**Port**: 3001  
**Tech**: Express.js, OpenAI Function Calling

**UI Features**:
- Tool list in sidebar
- Example question buttons
- Tool usage badges in messages
- Conversation history
- Loading animations

**What you'll build**:
- Tool registry system
- Function calling agent
- Multi-tool orchestration
- Tool execution engine
- Enhanced chat UI

**Perfect for**: Learning agents and function calling

---

### 3. Streaming Chat App
**Port**: 3000 (Next.js default)  
**Tech**: Next.js 14, React, Vercel AI SDK, TypeScript

**UI Features**:
- Real-time streaming
- Gradient design
- Message avatars
- Loading states
- Responsive layout

**What you'll build**:
- Next.js App Router API
- Streaming chat interface
- Real-time UI updates
- Modern React patterns
- TypeScript implementation

**Perfect for**: Modern full-stack GenAI apps

---

## 🎓 Interview Preparation

These projects cover **all essential SDE-1 GenAI topics**:

✅ **RAG** - Most important pattern  
✅ **Function Calling** - Agent capabilities  
✅ **Streaming** - Production UX  
✅ **Backend Integration** - API design  
✅ **Frontend Patterns** - Modern React  
✅ **UI/UX Design** - Chat interfaces  
✅ **Error Handling** - Production readiness  

### Common Interview Questions You Can Answer:

1. **"How would you build a chatbot over documents?"**
   → Show RAG Chatbot project with UI

2. **"How do agents use tools?"**
   → Show AI Agent project with tool visualization

3. **"How do you stream responses?"**
   → Show Streaming Chat project

4. **"What's the difference between RAG and fine-tuning?"**
   → Explain using RAG Chatbot

5. **"How does function calling work?"**
   → Explain using AI Agent project

6. **"How do you design a chat UI?"**
   → Show all three UI implementations

---

## 🔄 Extending Projects

### RAG Chatbot Extensions:
- Add PDF parsing
- Integrate Pinecone
- Add conversation history
- Implement reranking
- Add file upload UI

### AI Agent Extensions:
- Add real weather API
- Add database queries
- Add web search API
- Add multi-agent collaboration
- Add tool result previews

### Streaming Chat Extensions:
- Add authentication
- Persist conversations
- Add file uploads
- Support multiple models
- Add message reactions

---

## 📝 Best Practices Demonstrated

1. **Environment Variables**: Never commit API keys
2. **Error Handling**: Graceful error messages
3. **Type Safety**: TypeScript where appropriate
4. **Code Organization**: Modular structure
5. **Documentation**: Clear READMEs
6. **Production Ready**: Error handling, validation
7. **UI/UX**: Modern, responsive designs
8. **Accessibility**: Keyboard navigation, screen readers

---

## 🐛 Troubleshooting

**All projects need OpenAI API key**
- Create `.env` or `.env.local` file
- Add `OPENAI_API_KEY=sk-...`
- Never commit this file

**Port conflicts**
- Change PORT in `.env` or `package.json`
- Or stop other services using the port

**Module errors**
- Run `npm install` again
- Check Node.js version (18+)

**UI not loading**
- Check browser console for errors
- Verify server is running
- Check API endpoints are accessible

---

## 🎉 Next Steps

After completing these projects:

1. **Combine Concepts**: Build RAG + Agent + Streaming
2. **Add Production Features**: Auth, database, monitoring
3. **Deploy**: Vercel, Railway, or AWS
4. **Extend**: Add your own features
5. **Share**: Showcase in your portfolio

---

## 🎨 UI Screenshots & Features

### RAG Chatbot UI
- **Left Sidebar**: Document input, stats, instructions
- **Right Chat**: Message bubbles, source citations
- **Features**: Auto-resize input, smooth animations, responsive

### AI Agent UI
- **Left Sidebar**: Tool list, example questions
- **Right Chat**: Messages with tool badges
- **Features**: Tool visualization, conversation history

### Streaming Chat UI
- **Full Screen**: Gradient background
- **Chat Center**: Message bubbles
- **Features**: Real-time streaming, loading states

---

**Happy Building! 🚀**

These projects give you **complete, working examples** with **beautiful UIs** of the most important GenAI patterns for SDE-1 roles.
