/**
 * ============================================
 * AI AGENT - FUNCTION CALLING IMPLEMENTATION
 * ============================================
 * 
 * Handles agent reasoning and tool calling
 */

import OpenAI from 'openai';

export class AIAgent {
  constructor(options = {}) {
    this.openai = new OpenAI({ apiKey: options.openaiApiKey });
    this.toolRegistry = options.toolRegistry;
    this.model = options.model || 'gpt-3.5-turbo';
    this.maxIterations = options.maxIterations || 5; // Prevent infinite loops
  }

  /**
   * Process a message with the agent
   */
  async process(userMessage, conversationHistory = []) {
    const toolsUsed = [];
    let currentHistory = [...conversationHistory];
    let iteration = 0;

    // Add user message to history
    currentHistory.push({
      role: 'user',
      content: userMessage
    });

    // Agent loop (can call tools multiple times)
    while (iteration < this.maxIterations) {
      iteration++;

      // Get tools schema for OpenAI
      const tools = this.toolRegistry.getToolsSchema();

      // Call OpenAI with function calling
      const response = await this.openai.chat.completions.create({
        model: this.model,
        messages: currentHistory,
        tools: tools.length > 0 ? tools : undefined,
        tool_choice: tools.length > 0 ? 'auto' : undefined,
        temperature: 0.7
      });

      const message = response.choices[0].message;
      
      // Add assistant message to history
      currentHistory.push({
        role: 'assistant',
        content: message.content || null,
        tool_calls: message.tool_calls || null
      });

      // Check if agent wants to call a tool
      if (message.tool_calls && message.tool_calls.length > 0) {
        // Execute all tool calls
        for (const toolCall of message.tool_calls) {
          const toolName = toolCall.function.name;
          const toolArgs = JSON.parse(toolCall.function.arguments);

          console.log(`🔧 Agent calling tool: ${toolName}`, toolArgs);

          // Execute tool
          const toolResult = await this.toolRegistry.executeTool(toolName, toolArgs);

          toolsUsed.push({
            tool: toolName,
            arguments: toolArgs,
            result: toolResult
          });

          // Add tool result to history
          currentHistory.push({
            role: 'tool',
            tool_call_id: toolCall.id,
            name: toolName,
            content: JSON.stringify(toolResult)
          });
        }

        // Continue loop to let agent process tool results
        continue;
      }

      // No more tool calls, agent has final answer
      return {
        response: message.content,
        toolsUsed,
        reasoning: this.extractReasoning(currentHistory),
        conversationHistory: currentHistory
      };
    }

    // Max iterations reached
    return {
      response: "I've reached the maximum number of reasoning steps. Please try a simpler question.",
      toolsUsed,
      reasoning: 'Max iterations reached',
      conversationHistory: currentHistory
    };
  }

  /**
   * Extract reasoning from conversation
   */
  extractReasoning(history) {
    const toolCalls = history
      .filter(msg => msg.tool_calls)
      .flatMap(msg => msg.tool_calls);

    if (toolCalls.length === 0) {
      return 'Direct answer without tools';
    }

    return `Used ${toolCalls.length} tool call(s) to gather information`;
  }
}
