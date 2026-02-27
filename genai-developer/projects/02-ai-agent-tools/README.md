# AI Agent with Tools - Complete Project

A complete **AI Agent** that uses **OpenAI Function Calling** to execute tools and answer complex questions.

## 🎯 What This Project Demonstrates

- ✅ **Function Calling**: OpenAI Tools API integration
- ✅ **Tool Registry**: Manage multiple tools
- ✅ **Multi-Step Reasoning**: Agent can call multiple tools in sequence
- ✅ **Tool Execution**: Calculator, weather, search, time, unit converter
- ✅ **Agent Loop**: Agent decides when to use tools
- ✅ **Full-Stack**: Express.js backend + HTML/JS frontend

## 📁 Project Structure

```
02-ai-agent-tools/
├── server.js              # Express server
├── lib/
│   ├── ai-agent.js        # Agent with function calling
│   └── tools.js           # Tool registry and implementations
├── public/
│   └── index.html         # Web UI
├── package.json
├── .env.example
└── README.md
```

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
cd genai-developer/projects/02-ai-agent-tools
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

Navigate to: `http://localhost:3001`

## 📖 How to Use

1. **Ask Simple Questions**:
   - "What is 25 * 4?"
   - "What's the weather in San Francisco?"

2. **Ask Complex Questions** (Agent uses multiple tools):
   - "Convert 10 miles to kilometers and then multiply by 2"
   - "What's the weather in New York and what time is it there?"

3. **Watch Tool Execution**:
   - The agent will show which tools it used
   - See the reasoning process

## 🔧 Available Tools

### 1. Calculator (`calculate`)
Performs mathematical calculations.

**Example**: "What is 15 * 23 + 100?"

### 2. Weather (`get_weather`)
Gets weather for a city (mock data).

**Example**: "What's the weather in London?"

### 3. Web Search (`search_web`)
Searches the web (mock data).

**Example**: "Search for information about AI"

### 4. Current Time (`get_current_time`)
Gets current date/time.

**Example**: "What time is it in Tokyo?"

### 5. Unit Converter (`convert_units`)
Converts between units.

**Example**: "Convert 100°F to Celsius"

## 🏗️ Architecture

### Agent Flow

```
User Question
    ↓
Agent Reasoning (OpenAI)
    ↓
Tool Call Decision
    ↓
Execute Tool(s)
    ↓
Tool Results
    ↓
Agent Processes Results
    ↓
Final Answer (or more tool calls)
```

### Key Components

- **AIAgent**: Handles OpenAI function calling and agent loop
- **ToolRegistry**: Manages available tools and their schemas
- **Tools**: Individual tool implementations

## 🔄 How Function Calling Works

1. **Define Tools**: Each tool has a name, description, and parameters schema
2. **Send to OpenAI**: Tools schema sent with chat completion request
3. **OpenAI Decides**: Model decides if/when to call tools
4. **Execute Tools**: Backend executes the tool with provided arguments
5. **Return Results**: Tool results sent back to OpenAI
6. **Generate Answer**: OpenAI uses tool results to generate final answer

## 📝 Example API Usage

### Chat Endpoint

```bash
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "What is 25 * 4 + 100?",
    "conversationHistory": []
  }'
```

**Response:**
```json
{
  "response": "25 * 4 equals 100, and 100 + 100 equals 200.",
  "toolsUsed": [
    {
      "tool": "calculate",
      "arguments": { "expression": "25 * 4" },
      "result": { "success": true, "result": 100 }
    },
    {
      "tool": "calculate",
      "arguments": { "expression": "100 + 100" },
      "result": { "success": true, "result": 200 }
    }
  ],
  "reasoning": "Used 2 tool call(s) to gather information"
}
```

## 🎓 Learning Outcomes

After building this project, you'll understand:

- ✅ How OpenAI Function Calling works
- ✅ Tool schema definition
- ✅ Agent reasoning loops
- ✅ Multi-step tool execution
- ✅ Building production-ready agents

## 🔄 Production Improvements

1. **Real APIs**: Replace mock tools with real APIs:
   - Weather API (OpenWeatherMap)
   - Search API (Google Custom Search)
   - Database queries

2. **Error Handling**: Better error handling for tool failures

3. **Tool Validation**: Validate tool arguments before execution

4. **Rate Limiting**: Prevent tool abuse

5. **Tool Caching**: Cache tool results when appropriate

6. **Streaming**: Stream agent responses for better UX

## 🐛 Troubleshooting

**Error: "Tool not found"**
- Make sure tool is registered in ToolRegistry

**Agent doesn't use tools**
- Check tool descriptions are clear
- Verify tool schemas are correct
- Try more explicit questions

**Max iterations reached**
- Agent is stuck in a loop
- Simplify the question
- Increase maxIterations (not recommended)

## 📝 Next Steps

1. Add more tools (database queries, API calls)
2. Implement real weather/search APIs
3. Add conversation memory
4. Implement streaming responses
5. Add tool result validation

---

**Happy Building! 🚀**
