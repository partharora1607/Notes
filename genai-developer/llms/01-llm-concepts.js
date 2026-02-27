/**
 * ============================================
 * LARGE LANGUAGE MODELS (LLMs) - CONCEPTS
 * ============================================
 * 
 * This file covers:
 * - What is an LLM?
 * - Pre-training vs Fine-tuning
 * - Instruct models vs base models
 * - Popular LLMs (GPT, Claude, LLaMA, Mistral)
 * - Temperature, top-p, max tokens
 */

// ============================================
// 1. WHAT IS AN LLM?
// ============================================

/**
 * LARGE LANGUAGE MODEL (LLM)
 * 
 * Definition: AI model trained on massive text data to understand
 * and generate human-like text
 * 
 * Key Characteristics:
 * - Billions of parameters
 * - Trained on internet-scale data
 * - Can generate, understand, translate, summarize
 * - Few-shot learning capability
 */

class LLMConcept {
  static explain() {
    return {
      definition: 'AI model trained on massive text data',
      size: 'Billions of parameters (GPT-3: 175B, GPT-4: ~1.7T)',
      training: 'Trained on internet text (books, articles, code, etc.)',
      capabilities: [
        'Text generation',
        'Question answering',
        'Translation',
        'Summarization',
        'Code generation',
        'Conversation'
      ],
      examples: ['GPT-4', 'Claude', 'LLaMA', 'Mistral']
    };
  }

  // How LLMs work (simplified)
  static howItWorks() {
    console.log('How LLMs Work:');
    console.log('');
    console.log('1. Pre-training:');
    console.log('   - Train on massive text corpus');
    console.log('   - Learn language patterns');
    console.log('   - Predict next word');
    console.log('');
    console.log('2. Fine-tuning (optional):');
    console.log('   - Adapt to specific tasks');
    console.log('   - Instruction following');
    console.log('   - Safety training');
    console.log('');
    console.log('3. Inference:');
    console.log('   - Given prompt, generate text');
    console.log('   - Token by token generation');
    console.log('   - Uses learned patterns');
  }
}

// ============================================
// 2. PRE-TRAINING vs FINE-TUNING
// ============================================

/**
 * PRE-TRAINING
 * 
 * Definition: Initial training on large unlabeled text corpus
 * 
 * What happens:
 * - Model learns language patterns
 * - Predicts next word in sequence
 * - Learns grammar, facts, reasoning
 * - Expensive (millions of dollars)
 * - Done by companies (OpenAI, Anthropic, etc.)
 */

class PreTraining {
  static explain() {
    return {
      purpose: 'Learn general language understanding',
      data: 'Massive text corpus (internet, books, articles)',
      task: 'Predict next word (language modeling)',
      cost: 'Millions of dollars, weeks/months',
      who: 'Large companies (OpenAI, Anthropic, Meta)',
      result: 'Base model (general purpose)'
    };
  }

  // Example training objective
  static trainingObjective() {
    const text = "The cat sat on the";
    const nextWord = "mat"; // Model learns to predict this
    
    console.log('Training example:');
    console.log(`Input: "${text}"`);
    console.log(`Target: "${nextWord}"`);
    console.log('Model learns: "on the" → often followed by noun');
  }
}

/**
 * FINE-TUNING
 * 
 * Definition: Additional training on specific task/data
 * 
 * What happens:
 * - Start with pre-trained model
 * - Train on task-specific data
 * - Adapt to specific use case
 * - Much cheaper than pre-training
 * - Can be done by developers
 */

class FineTuning {
  static explain() {
    return {
      purpose: 'Adapt model to specific task',
      data: 'Task-specific examples (Q&A pairs, instructions)',
      task: 'Learn task-specific patterns',
      cost: 'Much cheaper (hundreds to thousands)',
      who: 'Developers, companies',
      result: 'Specialized model'
    };
  }

  // Fine-tuning example
  static example() {
    const trainingData = [
      {
        input: "What is the capital of France?",
        output: "The capital of France is Paris."
      },
      {
        input: "What is the capital of Germany?",
        output: "The capital of Germany is Berlin."
      }
      // More examples...
    ];

    console.log('Fine-tuning data:');
    console.log('- Q&A pairs');
    console.log('- Instruction-following examples');
    console.log('- Domain-specific data');
  }

  // When to fine-tune
  static whenToFineTune() {
    return {
      yes: [
        'Need specific format/style',
        'Domain-specific knowledge',
        'Consistent behavior needed',
        'Cost optimization (fewer tokens)'
      ],
      no: [
        'General tasks (use prompt engineering)',
        'Limited data',
        'Budget constraints',
        'RAG can solve the problem'
      ]
    };
  }
}

// ============================================
// 3. INSTRUCT MODELS vs BASE MODELS
// ============================================

/**
 * BASE MODELS
 * 
 * Definition: Pre-trained models without instruction tuning
 * 
 * Characteristics:
 * - Continue text (not follow instructions)
 * - Need careful prompting
 * - More flexible but less controlled
 * - Examples: GPT-3 base, LLaMA base
 */

class BaseModel {
  static example() {
    const prompt = "The capital of France is";
    const completion = "Paris, a beautiful city known for...";
    
    console.log('Base model behavior:');
    console.log(`Prompt: "${prompt}"`);
    console.log(`Output: "${completion}"`);
    console.log('- Continues text naturally');
    console.log('- Doesn\'t follow instructions well');
  }

  static useCases = [
    'Text completion',
    'Creative writing',
    'Code completion',
    'Research (more control)'
  ];
}

/**
 * INSTRUCT MODELS
 * 
 * Definition: Fine-tuned to follow instructions
 * 
 * Characteristics:
 * - Follow instructions well
 * - Better at Q&A, tasks
 * - More predictable
 * - Examples: GPT-3.5-turbo, GPT-4, Claude
 */

class InstructModel {
  static example() {
    const prompt = "What is the capital of France?";
    const response = "The capital of France is Paris.";
    
    console.log('Instruct model behavior:');
    console.log(`Prompt: "${prompt}"`);
    console.log(`Output: "${response}"`);
    console.log('- Follows instructions');
    console.log('- Direct answers');
    console.log('- Better for applications');
  }

  static useCases = [
    'Chatbots',
    'Q&A systems',
    'Task completion',
    'Applications (most use cases)'
  ];
}

// ============================================
// 4. POPULAR LLMs
// ============================================

class PopularLLMs {
  static models = {
    'GPT-4': {
      company: 'OpenAI',
      size: '~1.7T parameters',
      context: 128000,
      strengths: ['Best overall', 'Code generation', 'Reasoning'],
      useCases: ['Complex tasks', 'Code', 'Analysis']
    },
    'GPT-3.5-turbo': {
      company: 'OpenAI',
      size: '~175B parameters',
      context: 16385,
      strengths: ['Fast', 'Cost-effective', 'Good performance'],
      useCases: ['General tasks', 'Chatbots', 'Applications']
    },
    'Claude 3 Opus': {
      company: 'Anthropic',
      size: 'Unknown',
      context: 200000,
      strengths: ['Long context', 'Safety', 'Analysis'],
      useCases: ['Long documents', 'Analysis', 'Safe applications']
    },
    'Claude 3 Sonnet': {
      company: 'Anthropic',
      size: 'Unknown',
      context: 200000,
      strengths: ['Balanced', 'Fast', 'Good performance'],
      useCases: ['General tasks', 'Applications']
    },
    'LLaMA 2': {
      company: 'Meta',
      size: '7B, 13B, 70B',
      context: 4096,
      strengths: ['Open source', 'Customizable', 'Free'],
      useCases: ['Self-hosting', 'Customization', 'Research']
    },
    'Mistral 7B': {
      company: 'Mistral AI',
      size: '7B parameters',
      context: 8192,
      strengths: ['Small, efficient', 'Open source', 'Fast'],
      useCases: ['Efficient applications', 'Edge devices']
    }
  };

  static compare() {
    console.log('LLM Comparison:');
    console.log('');
    console.log('Best Overall: GPT-4');
    console.log('Best Value: GPT-3.5-turbo');
    console.log('Longest Context: Claude 3 (200K)');
    console.log('Open Source: LLaMA 2, Mistral');
    console.log('Most Efficient: Mistral 7B');
  }
}

// ============================================
// 5. GENERATION PARAMETERS
// ============================================

/**
 * TEMPERATURE
 * 
 * Range: 0.0 to 2.0 (usually 0.0 to 1.0)
 * 
 * Effect:
 * - Low (0.0-0.3): Deterministic, focused
 * - Medium (0.5-0.7): Balanced creativity
 * - High (0.8-1.0+): Creative, random
 * 
 * Use cases:
 * - Low: Factual answers, code generation
 * - High: Creative writing, brainstorming
 */

class Temperature {
  static explain() {
    return {
      range: '0.0 to 2.0 (typically 0.0 to 1.0)',
      low: {
        value: '0.0 - 0.3',
        behavior: 'Deterministic, focused, consistent',
        useCases: ['Factual Q&A', 'Code generation', 'Data extraction']
      },
      medium: {
        value: '0.5 - 0.7',
        behavior: 'Balanced creativity and consistency',
        useCases: ['General tasks', 'Chatbots', 'Most applications']
      },
      high: {
        value: '0.8 - 1.0+',
        behavior: 'Creative, diverse, random',
        useCases: ['Creative writing', 'Brainstorming', 'Ideation']
      }
    };
  }

  static examples() {
    const prompt = "Write a haiku about coding";
    
    console.log('Temperature Examples:');
    console.log('');
    console.log('Temperature 0.0 (deterministic):');
    console.log('Code flows like streams');
    console.log('Functions dance in harmony');
    console.log('Bugs find their way out');
    console.log('');
    console.log('Temperature 0.7 (balanced):');
    console.log('Lines of logic weave');
    console.log('Algorithms solve problems');
    console.log('Debugging brings peace');
    console.log('');
    console.log('Temperature 1.0 (creative):');
    console.log('Binary dreams awake');
    console.log('Syntax whispers to machines');
    console.log('Logic blooms in code');
  }
}

/**
 * TOP-P (Nucleus Sampling)
 * 
 * Range: 0.0 to 1.0
 * 
 * Effect: Controls diversity by considering top tokens
 * 
 * How it works:
 * - Consider tokens until cumulative probability reaches top-p
 * - Top-p 0.9: Consider tokens covering 90% probability mass
 * - Lower = more focused, Higher = more diverse
 */

class TopP {
  static explain() {
    return {
      range: '0.0 to 1.0',
      definition: 'Nucleus sampling - considers top tokens',
      low: {
        value: '0.1 - 0.5',
        behavior: 'Very focused, considers few tokens',
        useCases: ['Precise tasks', 'Consistent output']
      },
      medium: {
        value: '0.7 - 0.9',
        behavior: 'Balanced, considers most likely tokens',
        useCases: ['General use', 'Recommended default']
      },
      high: {
        value: '0.95 - 1.0',
        behavior: 'Very diverse, considers many tokens',
        useCases: ['Creative tasks', 'Exploration']
      }
    };
  }

  static vsTemperature() {
    console.log('Top-P vs Temperature:');
    console.log('');
    console.log('Temperature:');
    console.log('- Affects all tokens');
    console.log('- Scales probabilities');
    console.log('- Can make unlikely tokens likely');
    console.log('');
    console.log('Top-P:');
    console.log('- Considers top tokens only');
    console.log('- Filters by probability mass');
    console.log('- More controlled diversity');
    console.log('');
    console.log('Recommendation:');
    console.log('- Use temperature OR top-p (not both)');
    console.log('- Top-p often more predictable');
    console.log('- Temperature simpler to understand');
  }
}

/**
 * MAX TOKENS
 * 
 * Definition: Maximum tokens to generate
 * 
 * Effect: Limits response length
 * 
 * Considerations:
 * - Includes prompt + response
 * - Must fit in context window
 * - Higher = longer responses, more cost
 */

class MaxTokens {
  static explain() {
    return {
      definition: 'Maximum tokens in response',
      considerations: [
        'Includes prompt tokens',
        'Must fit in context window',
        'Higher = longer responses',
        'Higher = more cost'
      ],
      recommendations: {
        'Short answers': '50-100 tokens',
        'Paragraphs': '200-500 tokens',
        'Long form': '1000-2000 tokens',
        'Documents': '4000+ tokens'
      }
    };
  }

  static calculate(promptLength, desiredResponseLength) {
    const promptTokens = Math.ceil(promptLength / 4);
    const responseTokens = Math.ceil(desiredResponseLength / 4);
    const total = promptTokens + responseTokens;
    
    return {
      promptTokens,
      responseTokens,
      total,
      fitsInGPT35: total < 4096,
      fitsInGPT4: total < 8192
    };
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. LLM: Large language model trained on massive text
 * 2. Pre-training: Learn language, Fine-tuning: Adapt to task
 * 3. Instruct models: Follow instructions, Base models: Continue text
 * 4. Temperature: Controls randomness (0=deterministic, 1=creative)
 * 5. Top-P: Controls diversity via probability mass
 * 6. Max tokens: Limits response length
 * 
 * FOR DEVELOPERS:
 * - Use instruct models for applications
 * - Temperature 0.7 for most tasks
 * - Set max_tokens appropriately
 * - Understand model capabilities
 */

export {
  LLMConcept,
  PreTraining,
  FineTuning,
  BaseModel,
  InstructModel,
  PopularLLMs,
  Temperature,
  TopP,
  MaxTokens
};
