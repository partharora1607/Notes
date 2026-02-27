/**
 * ============================================
 * TOOL REGISTRY - AVAILABLE TOOLS
 * ============================================
 * 
 * Defines and manages tools that the agent can use
 */

import axios from 'axios';

export class ToolRegistry {
  constructor() {
    this.tools = new Map();
    this.registerDefaultTools();
  }

  /**
   * Register default tools
   */
  registerDefaultTools() {
    // Calculator tool
    this.registerTool({
      name: 'calculate',
      description: 'Performs mathematical calculations. Can handle addition, subtraction, multiplication, division, and more complex expressions.',
      parameters: {
        type: 'object',
        properties: {
          expression: {
            type: 'string',
            description: 'Mathematical expression to evaluate (e.g., "2 + 2", "10 * 5", "sqrt(16)")'
          }
        },
        required: ['expression']
      },
      execute: async (args) => {
        try {
          // Safe evaluation (in production, use a proper math parser)
          const expression = args.expression.replace(/[^0-9+\-*/().\s]/g, '');
          const result = Function(`"use strict"; return (${expression})`)();
          return {
            success: true,
            expression: args.expression,
            result: result
          };
        } catch (error) {
          return {
            success: false,
            error: error.message
          };
        }
      }
    });

    // Weather tool (mock)
    this.registerTool({
      name: 'get_weather',
      description: 'Gets the current weather for a given city. Returns temperature, conditions, and humidity.',
      parameters: {
        type: 'object',
        properties: {
          city: {
            type: 'string',
            description: 'The city name (e.g., "San Francisco", "New York")'
          },
          units: {
            type: 'string',
            enum: ['celsius', 'fahrenheit'],
            description: 'Temperature units',
            default: 'celsius'
          }
        },
        required: ['city']
      },
      execute: async (args) => {
        // Mock weather data (in production, use real weather API)
        const mockWeather = {
          'san francisco': { temp: 18, condition: 'Sunny', humidity: 65 },
          'new york': { temp: 22, condition: 'Cloudy', humidity: 70 },
          'london': { temp: 15, condition: 'Rainy', humidity: 80 }
        };

        const cityLower = args.city.toLowerCase();
        const weather = mockWeather[cityLower] || {
          temp: 20,
          condition: 'Partly Cloudy',
          humidity: 60
        };

        const temp = args.units === 'fahrenheit' 
          ? (weather.temp * 9/5) + 32 
          : weather.temp;

        return {
          city: args.city,
          temperature: `${temp}°${args.units === 'fahrenheit' ? 'F' : 'C'}`,
          condition: weather.condition,
          humidity: `${weather.humidity}%`
        };
      }
    });

    // Search tool (mock)
    this.registerTool({
      name: 'search_web',
      description: 'Searches the web for information about a given query. Returns relevant search results.',
      parameters: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description: 'The search query'
          },
          max_results: {
            type: 'number',
            description: 'Maximum number of results to return',
            default: 5
          }
        },
        required: ['query']
      },
      execute: async (args) => {
        // Mock search results (in production, use real search API)
        return {
          query: args.query,
          results: [
            {
              title: `Information about ${args.query}`,
              snippet: `This is a mock result about ${args.query}. In production, this would be real search results.`,
              url: `https://example.com/search?q=${encodeURIComponent(args.query)}`
            }
          ],
          note: 'This is mock data. In production, integrate with a real search API.'
        };
      }
    });

    // Current time tool
    this.registerTool({
      name: 'get_current_time',
      description: 'Gets the current date and time in a specified timezone.',
      parameters: {
        type: 'object',
        properties: {
          timezone: {
            type: 'string',
            description: 'Timezone (e.g., "UTC", "America/New_York", "Asia/Tokyo")',
            default: 'UTC'
          }
        }
      },
      execute: async (args) => {
        const now = new Date();
        return {
          timestamp: now.toISOString(),
          formatted: now.toLocaleString('en-US', { 
            timeZone: args.timezone || 'UTC',
            dateStyle: 'full',
            timeStyle: 'long'
          }),
          timezone: args.timezone || 'UTC'
        };
      }
    });

    // Unit converter tool
    this.registerTool({
      name: 'convert_units',
      description: 'Converts between different units (length, weight, temperature, etc.)',
      parameters: {
        type: 'object',
        properties: {
          value: {
            type: 'number',
            description: 'The value to convert'
          },
          from_unit: {
            type: 'string',
            description: 'Source unit (e.g., "miles", "celsius", "pounds")'
          },
          to_unit: {
            type: 'string',
            description: 'Target unit (e.g., "kilometers", "fahrenheit", "kilograms")'
          }
        },
        required: ['value', 'from_unit', 'to_unit']
      },
      execute: async (args) => {
        const { value, from_unit, to_unit } = args;
        
        // Simple conversions (extend as needed)
        const conversions = {
          'miles_to_km': (v) => v * 1.60934,
          'km_to_miles': (v) => v / 1.60934,
          'celsius_to_fahrenheit': (v) => (v * 9/5) + 32,
          'fahrenheit_to_celsius': (v) => (v - 32) * 5/9,
          'pounds_to_kg': (v) => v * 0.453592,
          'kg_to_pounds': (v) => v / 0.453592
        };

        const key = `${from_unit.toLowerCase()}_to_${to_unit.toLowerCase()}`;
        const convert = conversions[key];

        if (!convert) {
          return {
            success: false,
            error: `Conversion from ${from_unit} to ${to_unit} not supported`
          };
        }

        return {
          success: true,
          value: value,
          from_unit: from_unit,
          to_unit: to_unit,
          result: convert(value)
        };
      }
    });
  }

  /**
   * Register a new tool
   */
  registerTool(tool) {
    this.tools.set(tool.name, tool);
  }

  /**
   * Get tool by name
   */
  getTool(name) {
    return this.tools.get(name);
  }

  /**
   * Execute a tool
   */
  async executeTool(name, args) {
    const tool = this.tools.get(name);
    
    if (!tool) {
      throw new Error(`Tool ${name} not found`);
    }

    try {
      return await tool.execute(args);
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * Get OpenAI tools schema
   */
  getToolsSchema() {
    return Array.from(this.tools.values()).map(tool => ({
      type: 'function',
      function: {
        name: tool.name,
        description: tool.description,
        parameters: tool.parameters
      }
    }));
  }

  /**
   * Get all tools
   */
  getAllTools() {
    return Array.from(this.tools.values()).map(tool => ({
      name: tool.name,
      description: tool.description,
      parameters: tool.parameters
    }));
  }

  /**
   * Get tool names
   */
  getToolNames() {
    return Array.from(this.tools.keys());
  }
}
