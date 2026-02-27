/**
 * ============================================
 * STREAMING CHAT API - NEXT.JS ROUTE HANDLER
 * ============================================
 * 
 * Handles streaming chat completions using Vercel AI SDK
 */

import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';
import { NextRequest } from 'next/server';

export const runtime = 'edge'; // Use Edge runtime for faster responses

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return new Response(
        JSON.stringify({ error: 'Messages array is required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Stream text using Vercel AI SDK
    const result = await streamText({
      model: openai('gpt-3.5-turbo'),
      messages,
      temperature: 0.7,
      maxTokens: 1000,
    });

    // Return streaming response
    return result.toDataStreamResponse();
  } catch (error: any) {
    console.error('Chat API error:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
