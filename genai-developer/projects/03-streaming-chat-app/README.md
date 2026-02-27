# Streaming Chat App - Complete Project

A complete **Next.js streaming chat application** with real-time AI responses using the Vercel AI SDK.

## 🎯 What This Project Demonstrates

- ✅ **Next.js App Router**: Modern Next.js 14+ architecture
- ✅ **Streaming Responses**: Real-time token-by-token streaming
- ✅ **Vercel AI SDK**: Simplified AI integration
- ✅ **React Hooks**: `useChat` hook for chat state
- ✅ **TypeScript**: Full type safety
- ✅ **Tailwind CSS**: Modern styling
- ✅ **Edge Runtime**: Fast API responses

## 📁 Project Structure

```
03-streaming-chat-app/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts      # Streaming API endpoint
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Main chat page
│   └── globals.css           # Global styles
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── next.config.js
└── README.md
```

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
cd genai-developer/projects/03-streaming-chat-app
npm install
```

### 2. Configure Environment

Create `.env.local` file:

```bash
OPENAI_API_KEY=sk-your-key-here
```

### 3. Run Development Server

```bash
npm run dev
```

### 4. Open in Browser

Navigate to: `http://localhost:3000`

## 📖 How It Works

### Streaming Flow

1. **User sends message** → React form submission
2. **API route receives** → `/api/chat` route handler
3. **Vercel AI SDK** → `streamText()` creates stream
4. **OpenAI API** → Streams tokens back
5. **Frontend receives** → `useChat` hook updates UI in real-time
6. **User sees** → Text appears token-by-token

### Key Technologies

- **Next.js App Router**: File-based routing, Server Components
- **Vercel AI SDK**: `ai` package for streaming
- **React `useChat`**: Hook for chat state management
- **Edge Runtime**: Fast API responses at the edge

## 🔧 API Endpoint

### `POST /api/chat`

Streaming chat completion endpoint.

**Request:**
```json
{
  "messages": [
    { "role": "user", "content": "Hello!" }
  ]
}
```

**Response:**
Streaming text/event-stream format (handled automatically by `useChat` hook).

## 🎨 Features

- ✅ **Real-time Streaming**: See responses as they're generated
- ✅ **Conversation History**: Maintains chat context
- ✅ **Loading States**: Visual feedback during generation
- ✅ **Responsive Design**: Works on all devices
- ✅ **TypeScript**: Full type safety

## 🏗️ Architecture

```
┌─────────────┐
│   Browser   │
│  (React)    │
└──────┬──────┘
       │ HTTP POST
       ▼
┌─────────────┐
│  Next.js    │
│  API Route  │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ Vercel AI   │
│    SDK      │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   OpenAI    │
│     API     │
└─────────────┘
```

## 📝 Code Highlights

### Streaming API Route

```typescript
// app/api/chat/route.ts
export async function POST(req: NextRequest) {
  const { messages } = await req.json();
  
  const result = await streamText({
    model: openai('gpt-3.5-turbo'),
    messages,
  });
  
  return result.toDataStreamResponse();
}
```

### Chat UI Component

```typescript
// app/page.tsx
const { messages, input, handleInputChange, handleSubmit } = useChat({
  api: '/api/chat',
});
```

## 🎓 Learning Outcomes

After building this project, you'll understand:

- ✅ Next.js App Router patterns
- ✅ Streaming responses in Next.js
- ✅ Vercel AI SDK usage
- ✅ React hooks for chat
- ✅ Edge runtime benefits
- ✅ TypeScript in Next.js

## 🔄 Production Improvements

1. **Authentication**: Add user authentication
2. **Rate Limiting**: Prevent API abuse
3. **Error Handling**: Better error messages
4. **Message Persistence**: Save chat history
5. **Multi-user Support**: User-specific chats
6. **File Uploads**: Support document uploads
7. **Voice Input**: Add speech-to-text
8. **Custom Models**: Support different models

## 🐛 Troubleshooting

**Error: "OPENAI_API_KEY not found"**
- Make sure `.env.local` exists with your API key

**Streaming not working**
- Check browser console for errors
- Verify API route is accessible
- Check OpenAI API key is valid

**Build errors**
- Run `npm install` again
- Clear `.next` folder: `rm -rf .next`

## 📝 Next Steps

1. Add conversation persistence (database)
2. Implement user authentication
3. Add file upload support
4. Create chat history sidebar
5. Add model selection
6. Implement rate limiting
7. Add error boundaries

## 🚀 Deployment

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

The app will automatically:
- Use Edge runtime
- Handle streaming
- Optimize for production

---

**Happy Building! 🚀**
