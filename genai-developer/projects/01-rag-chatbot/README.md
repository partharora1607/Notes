# RAG Chatbot - Complete Project

A complete **Retrieval Augmented Generation (RAG)** chatbot that can answer questions based on uploaded documents.

## 🎯 What This Project Demonstrates

- ✅ **Document Ingestion**: Load and process text documents
- ✅ **Text Chunking**: Split documents into manageable chunks
- ✅ **Embeddings**: Generate vector embeddings using OpenAI
- ✅ **Vector Storage**: Store and search embeddings (in-memory, easily replaceable)
- ✅ **Similarity Search**: Find relevant document chunks
- ✅ **RAG Query**: Augment LLM with retrieved context
- ✅ **Full-Stack**: Express.js backend + HTML/JS frontend

## 📁 Project Structure

```
01-rag-chatbot/
├── server.js              # Express server
├── lib/
│   ├── rag-system.js      # Core RAG implementation
│   ├── document-loader.js # Document processing
│   └── utils.js           # Utility functions
├── public/
│   └── index.html         # Web UI
├── package.json
├── .env.example
└── README.md
```

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
cd genai-developer/projects/01-rag-chatbot
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` and add your OpenAI API key:
```
OPENAI_API_KEY=sk-your-key-here
```

### 3. Run the Server

```bash
npm start
```

Or with auto-reload:
```bash
npm run dev
```

### 4. Open in Browser

Navigate to: `http://localhost:3000`

## 📖 How to Use

1. **Add a Document**: 
   - Paste text in the "Add Document" section
   - Click "Ingest Document"
   - The system will chunk and embed the text

2. **Ask Questions**:
   - Type your question in the input field
   - Click "Ask" or press Enter
   - The chatbot will retrieve relevant chunks and generate an answer

3. **View Sources**:
   - Each answer shows the source chunks used
   - Similarity scores indicate relevance

## 🔧 API Endpoints

### `POST /api/ingest`
Ingest a document into the vector store.

**Request:**
```json
{
  "text": "Your document text here...",
  "metadata": { "title": "Document Title" }
}
```

**Response:**
```json
{
  "success": true,
  "chunksProcessed": 5,
  "message": "Document ingested successfully"
}
```

### `POST /api/query`
Query the RAG system.

**Request:**
```json
{
  "question": "What is this document about?",
  "topK": 3
}
```

**Response:**
```json
{
  "answer": "The document is about...",
  "sources": [
    {
      "text": "Relevant chunk text...",
      "metadata": {...},
      "similarity": 0.85
    }
  ],
  "metadata": {
    "tokensUsed": 250,
    "model": "gpt-3.5-turbo"
  }
}
```

### `GET /api/stats`
Get system statistics.

### `DELETE /api/clear`
Clear all ingested documents.

## 🏗️ Architecture

### RAG Flow

1. **Ingestion**:
   ```
   Document → Chunking → Embeddings → Vector Store
   ```

2. **Query**:
   ```
   Question → Embedding → Similarity Search → Context Retrieval → LLM → Answer
   ```

### Key Components

- **RAGSystem**: Core RAG logic (embeddings, retrieval, generation)
- **DocumentLoader**: Text chunking strategies
- **Vector Store**: In-memory storage (replace with Pinecone/Weaviate for production)

## 🔄 Production Improvements

1. **Vector Database**: Replace in-memory store with:
   - Pinecone (managed)
   - Weaviate (self-hosted)
   - Chroma (local)
   - Supabase pgvector (PostgreSQL)

2. **Document Types**: Add support for:
   - PDF parsing (`pdf-parse`)
   - Word documents (`mammoth`)
   - Markdown files

3. **Advanced Chunking**:
   - Semantic chunking (preserve meaning)
   - Overlap strategies
   - Metadata preservation

4. **Caching**: Cache embeddings and common queries

5. **Streaming**: Stream LLM responses for better UX

## 📚 Learning Outcomes

After building this project, you'll understand:

- ✅ How RAG works end-to-end
- ✅ Embeddings and vector similarity
- ✅ Document chunking strategies
- ✅ Context augmentation
- ✅ Building production-ready RAG systems

## 🐛 Troubleshooting

**Error: "OPENAI_API_KEY not found"**
- Make sure `.env` file exists with your API key

**Error: "Failed to generate embeddings"**
- Check your OpenAI API key is valid
- Ensure you have API credits

**No results from query**
- Make sure you've ingested at least one document
- Try different questions

## 📝 Next Steps

1. Add PDF document support
2. Integrate with Pinecone for production vector storage
3. Add conversation history
4. Implement streaming responses
5. Add authentication and user management

---

**Happy Building! 🚀**
