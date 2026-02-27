/**
 * ============================================
 * AI AGENTS & AGENTIC SYSTEMS
 * ============================================
 * 
 * This file covers:
 * - What is an AI Agent
 * - Tool calling / Function calling
 * - Multi-step reasoning
 * - Frameworks (LangChain, LlamaIndex, CrewAI)
 */

class AIAgents {
  static whatIsAgent() {
    return {
      definition: 'AI system that can take actions using tools',
      components: [
        'LLM for reasoning',
        'Tools/functions to call',
        'Memory for context',
        'Planning capability'
      ],
      types: {
        autonomous: 'Can act independently',
        semiAutonomous: 'Requires human approval',
        reactive: 'Responds to events',
        proactive: 'Takes initiative'
      }
    };
  }

  static toolCalling() {
    return {
      concept: 'LLM calls external functions/tools',
      example: 'Agent calls weather API, calculator, database',
      flow: [
        '1. User asks question',
        '2. LLM decides which tool to use',
        '3. Tool executes',
        '4. LLM uses result to answer'
      ]
    };
  }

  static frameworks = {
    langchain: {
      description: 'Most popular, Python/JS',
      useCase: 'General purpose agent building',
      features: ['Tools', 'Chains', 'Memory', 'Agents'],
      note: 'See 02-langchain-deep-dive.py for detailed guide'
    },
    langraph: {
      description: 'State machines for agents (Python)',
      useCase: 'Complex workflows, cycles, human-in-the-loop',
      features: ['State machines', 'Cycles', 'Checkpointing', 'Multi-step'],
      note: 'See 03-langraph-deep-dive.py for detailed guide'
    },
    llamaindex: {
      description: 'Focus on data/RAG',
      useCase: 'Data-centric applications',
      features: ['Data connectors', 'RAG', 'Agents']
    },
    crewai: {
      description: 'Multi-agent systems',
      useCase: 'Collaborative agents',
      features: ['Agent collaboration', 'Tasks', 'Crews']
    }
  };
}

export { AIAgents };
