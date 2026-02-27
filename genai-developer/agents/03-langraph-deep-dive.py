"""
============================================
LANGGRAPH - DEEP DIVE
============================================

This file covers:
- What is LangGraph
- State machines for agents
- Nodes and edges
- Cycles and loops
- Examples in Python
- When to use LangGraph vs LangChain
"""

# ============================================
# 1. WHAT IS LANGGRAPH?
# ============================================

"""
LANGGRAPH: Build stateful, multi-actor applications with LLMs

Key Features:
- State machines for agents
- Cycles and loops
- Human-in-the-loop
- Persistence
- Checkpointing

Why Use LangGraph:
- Complex agent workflows
- Multi-step reasoning
- Stateful conversations
- Human approval workflows
- Better control flow
"""

# ============================================
# 2. INSTALLATION
# ============================================

"""
# Python
pip install langgraph

# Note: LangGraph is Python-only (no JS version yet)
"""

# ============================================
# 3. BASIC CONCEPTS
# ============================================

"""
LANGGRAPH CONCEPTS:

1. State: Shared state across nodes
2. Nodes: Functions that process state
3. Edges: Connections between nodes
4. Cycles: Loops in the graph
5. Checkpoints: Save state for resumption
"""

# ============================================
# 4. SIMPLE GRAPH EXAMPLE
# ============================================

"""
from langgraph.graph import StateGraph, END
from typing import TypedDict

# Define state
class GraphState(TypedDict):
    messages: list
    next: str

# Define nodes
def node1(state: GraphState):
    return {"messages": state["messages"] + ["Node 1 processed"]}

def node2(state: GraphState):
    return {"messages": state["messages"] + ["Node 2 processed"]}

# Build graph
workflow = StateGraph(GraphState)

# Add nodes
workflow.add_node("node1", node1)
workflow.add_node("node2", node2)

# Add edges
workflow.set_entry_point("node1")
workflow.add_edge("node1", "node2")
workflow.add_edge("node2", END)

# Compile
app = workflow.compile()

# Run
initial_state = {"messages": [], "next": ""}
result = app.invoke(initial_state)
"""

# ============================================
# 5. AGENT WITH TOOLS (LANGGRAPH)
# ============================================

"""
from langgraph.graph import StateGraph, END
from langgraph.prebuilt import ToolNode
from langchain.tools import Tool

# Define tools
tools = [
    Tool(
        name="Search",
        func=lambda q: f"Search results for {q}",
        description="Search the web"
    )
]

# Create tool node
tool_node = ToolNode(tools)

# Agent node
def agent_node(state):
    # LLM decides: use tool or finish
    # Simplified example
    if state["needs_tool"]:
        return {"next": "tools"}
    return {"next": END}

# Build graph
workflow = StateGraph(AgentState)
workflow.add_node("agent", agent_node)
workflow.add_node("tools", tool_node)
workflow.add_edge("agent", "tools", condition=lambda s: s["next"] == "tools")
workflow.add_edge("tools", "agent")
workflow.add_edge("agent", END, condition=lambda s: s["next"] == "end")
"""

# ============================================
# 6. CYCLES AND LOOPS
# ============================================

"""
LangGraph allows cycles (loops) in agent workflows

Example: Agent that can retry or refine
"""

# Example: Retry Logic
"""
def should_continue(state):
    if state["attempts"] < 3 and not state["success"]:
        return "retry"
    return "end"

def retry_node(state):
    # Retry logic
    state["attempts"] += 1
    # Try again
    return state

workflow.add_conditional_edges(
    "process",
    should_continue,
    {
        "retry": "retry_node",
        "end": END
    }
)
"""

# ============================================
# 7. HUMAN-IN-THE-LOOP
# ============================================

"""
LangGraph supports human approval in workflows
"""

# Example: Human Approval
"""
def needs_approval(state):
    if state["action"] == "delete":
        return "human_approval"
    return "continue"

def human_approval_node(state):
    # Wait for human input
    # In real implementation: use interrupts
    return state

workflow.add_conditional_edges(
    "agent",
    needs_approval,
    {
        "human_approval": "human_approval_node",
        "continue": "execute"
    }
)
"""

# ============================================
# 8. PERSISTENCE & CHECKPOINTING
# ============================================

"""
LangGraph can save and resume state
"""

# Example: Checkpointing
"""
from langgraph.checkpoint.memory import MemorySaver

# Create memory
memory = MemorySaver()

# Compile with checkpointing
app = workflow.compile(checkpointer=memory)

# Run with thread_id (for persistence)
config = {"configurable": {"thread_id": "1"}}
result = app.invoke(initial_state, config)

# Resume later
state = app.get_state(config)
"""

# ============================================
# 9. LANGGRAPH vs LANGCHAIN
# ============================================

"""
LANGCHAIN:
- Simpler workflows
- Linear chains
- Good for: RAG, simple agents, sequential processing

LANGGRAPH:
- Complex workflows
- Cycles and loops
- State machines
- Human-in-the-loop
- Good for: Complex agents, multi-step reasoning, approval workflows
"""

# ============================================
# 10. USE CASES
# ============================================

"""
LANGGRAPH USE CASES:

1. Multi-step agents (research, plan, execute)
2. Approval workflows (human review)
3. Retry logic (error handling)
4. Stateful conversations
5. Complex reasoning chains
"""

# ============================================
# SUMMARY
# ============================================

"""
KEY TAKEAWAYS:

1. LangGraph: State machines for agents
2. Nodes and edges: Build agent workflows
3. Cycles: Allow loops in workflows
4. Checkpointing: Save and resume state
5. Human-in-the-loop: Approval workflows
6. Use for: Complex agents, multi-step reasoning

FOR DEVELOPERS:
- Python-only (no JS version)
- Use for complex agent workflows
- Better than LangChain for stateful agents
- Great for multi-step reasoning
"""
