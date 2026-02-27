"""
============================================
LANGCHAIN - DEEP DIVE
============================================

This file covers:
- What is LangChain
- Core concepts (Chains, Agents, Tools, Memory)
- LangChain components
- Examples in Python
- LangChain.js (JavaScript version)

Note: LangChain is primarily Python, but LangChain.js exists for JavaScript
"""

# ============================================
# 1. WHAT IS LANGCHAIN?
# ============================================

"""
LANGCHAIN: Framework for building LLM applications

Key Features:
- Chains: Connect LLMs with other components
- Agents: LLMs that can use tools
- Memory: Conversation memory
- Tools: External functions agents can use
- Prompt Templates: Reusable prompts

Why Use LangChain:
- Simplifies LLM application development
- Handles complex workflows
- Built-in integrations
- Production-ready patterns
"""

# ============================================
# 2. INSTALLATION
# ============================================

"""
# Python
pip install langchain
pip install langchain-openai  # For OpenAI
pip install langchain-community  # Community integrations

# JavaScript/TypeScript
npm install langchain
npm install @langchain/openai
"""

# ============================================
# 3. BASIC USAGE (PYTHON)
# ============================================

# Example 1: Simple LLM call
"""
from langchain_openai import ChatOpenAI
from langchain.prompts import ChatPromptTemplate

# Initialize LLM
llm = ChatOpenAI(model="gpt-3.5-turbo")

# Simple call
response = llm.invoke("What is machine learning?")
print(response.content)
"""

# Example 2: Prompt Template
"""
from langchain.prompts import ChatPromptTemplate

template = ChatPromptTemplate.from_messages([
    ("system", "You are a helpful assistant"),
    ("human", "{question}")
])

prompt = template.format_messages(question="What is AI?")
response = llm.invoke(prompt)
"""

# ============================================
# 4. CHAINS
# ============================================

"""
CHAINS: Connect multiple components together

Types:
- LLM Chain: LLM + Prompt
- Sequential Chain: Multiple chains in sequence
- Router Chain: Route to different chains
"""

# Example: Simple Chain
"""
from langchain.chains import LLMChain
from langchain.prompts import PromptTemplate

prompt = PromptTemplate(
    input_variables=["topic"],
    template="Write a short explanation about {topic}"
)

chain = LLMChain(llm=llm, prompt=prompt)
result = chain.run("quantum computing")
"""

# Example: Sequential Chain
"""
from langchain.chains import SimpleSequentialChain

# Chain 1: Generate blog post title
title_chain = LLMChain(
    llm=llm,
    prompt=PromptTemplate(
        input_variables=["topic"],
        template="Write a blog post title about {topic}"
    )
)

# Chain 2: Write blog post
post_chain = LLMChain(
    llm=llm,
    prompt=PromptTemplate(
        input_variables=["title"],
        template="Write a blog post with this title: {title}"
    )
)

# Combine chains
overall_chain = SimpleSequentialChain(
    chains=[title_chain, post_chain],
    verbose=True
)

result = overall_chain.run("artificial intelligence")
"""

# ============================================
# 5. AGENTS
# ============================================

"""
AGENTS: LLMs that can use tools

Flow:
1. User asks question
2. Agent decides which tool to use
3. Tool executes
4. Agent uses result to answer
"""

# Example: Agent with Tools
"""
from langchain.agents import initialize_agent, Tool
from langchain.agents import AgentType
from langchain.utilities import SerpAPIWrapper

# Define tools
search = SerpAPIWrapper()
tools = [
    Tool(
        name="Search",
        func=search.run,
        description="Useful for searching the internet"
    ),
    Tool(
        name="Calculator",
        func=lambda x: eval(x),  # Simple calculator
        description="Useful for math calculations"
    )
]

# Initialize agent
agent = initialize_agent(
    tools,
    llm,
    agent=AgentType.ZERO_SHOT_REACT_DESCRIPTION,
    verbose=True
)

# Use agent
result = agent.run("What is the weather in San Francisco?")
"""

# ============================================
# 6. MEMORY
# ============================================

"""
MEMORY: Store conversation history

Types:
- ConversationBufferMemory: Store all messages
- ConversationBufferWindowMemory: Store last N messages
- ConversationSummaryMemory: Store summary
"""

# Example: Memory
"""
from langchain.memory import ConversationBufferMemory
from langchain.chains import ConversationChain

memory = ConversationBufferMemory()

conversation = ConversationChain(
    llm=llm,
    memory=memory,
    verbose=True
)

conversation.predict(input="Hi, my name is John")
conversation.predict(input="What's my name?")  # Remembers!
"""

# ============================================
# 7. TOOLS
# ============================================

"""
TOOLS: Functions agents can call

Built-in tools:
- Search (SerpAPI, DuckDuckGo)
- Calculator
- Python REPL
- Database
- Custom tools
"""

# Example: Custom Tool
"""
from langchain.tools import Tool

def get_weather(city: str) -> str:
    # Simulate weather API
    return f"Weather in {city}: 72°F, sunny"

weather_tool = Tool(
    name="Weather",
    func=get_weather,
    description="Get weather for a city"
)

tools = [weather_tool]
agent = initialize_agent(tools, llm, agent=AgentType.ZERO_SHOT_REACT_DESCRIPTION)
result = agent.run("What's the weather in New York?")
"""

# ============================================
# 8. LANGCHAIN WITH RAG
# ============================================

"""
LangChain makes RAG easier with built-in components
"""

# Example: RAG with LangChain
"""
from langchain.vectorstores import Chroma
from langchain.embeddings import OpenAIEmbeddings
from langchain.chains import RetrievalQA
from langchain.text_splitter import CharacterTextSplitter

# Load documents
from langchain.document_loaders import TextLoader
loader = TextLoader("document.txt")
documents = loader.load()

# Split into chunks
text_splitter = CharacterTextSplitter(chunk_size=1000, chunk_overlap=0)
texts = text_splitter.split_documents(documents)

# Create embeddings and vector store
embeddings = OpenAIEmbeddings()
vectorstore = Chroma.from_documents(texts, embeddings)

# Create RAG chain
qa_chain = RetrievalQA.from_chain_type(
    llm=llm,
    chain_type="stuff",
    retriever=vectorstore.as_retriever()
)

# Query
result = qa_chain.run("What is the document about?")
"""

# ============================================
# 9. LANGCHAIN.JS (JAVASCRIPT)
# ============================================

"""
LangChain.js: JavaScript/TypeScript version

Similar API to Python version
Works in Node.js and browsers
"""

# JavaScript Example (conceptual)
"""
// langchain.js example
import { ChatOpenAI } from "@langchain/openai";
import { ChatPromptTemplate } from "@langchain/core/prompts";

const llm = new ChatOpenAI({
  modelName: "gpt-3.5-turbo",
  temperature: 0.7
});

const prompt = ChatPromptTemplate.fromMessages([
  ["system", "You are a helpful assistant"],
  ["human", "{question}"]
]);

const chain = prompt.pipe(llm);
const response = await chain.invoke({
  question: "What is LangChain?"
});
"""

# ============================================
# 10. COMMON PATTERNS
# ============================================

"""
Common LangChain Patterns:

1. Q&A over Documents (RAG)
2. Conversational Agents
3. Tool-using Agents
4. Sequential Processing
5. Router Chains
"""

# ============================================
# SUMMARY
# ============================================

"""
KEY TAKEAWAYS:

1. LangChain: Framework for LLM applications
2. Chains: Connect components together
3. Agents: LLMs that use tools
4. Memory: Conversation history
5. Tools: Functions agents can call
6. LangChain.js: JavaScript version available

FOR DEVELOPERS:
- Use Python for LangChain (primary)
- LangChain.js available for JavaScript
- Simplifies building LLM apps
- Production-ready patterns
"""
