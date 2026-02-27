/**
 * ============================================
 * FRONTEND + GENAI (REACT)
 * ============================================
 * 
 * This file covers:
 * - Chat UI design
 * - Streaming UI
 * - Token usage display
 * - Feedback buttons
 */

import React, { useState, useEffect } from 'react';

// Chat UI component
class ChatUI extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      messages: [],
      input: '',
      streaming: false,
      tokensUsed: 0
    };
  }

  async handleSend() {
    const userMessage = this.state.input;
    this.setState({
      messages: [...this.state.messages, { role: 'user', content: userMessage }],
      input: '',
      streaming: true
    });

    // Stream response
    const response = await this.streamResponse(userMessage);
    this.setState({ streaming: false });
  }

  async streamResponse(message) {
    // Stream from backend
    const response = await fetch('/api/chat/stream', {
      method: 'POST',
      body: JSON.stringify({ message })
    });

    const reader = response.body.getReader();
    let assistantMessage = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = new TextDecoder().decode(value);
      const data = JSON.parse(chunk.replace('data: ', ''));
      assistantMessage += data.content;

      this.setState({
        messages: [
          ...this.state.messages,
          { role: 'assistant', content: assistantMessage }
        ]
      });
    }
  }

  render() {
    return (
      <div className="chat-container">
        <div className="messages">
          {this.state.messages.map((msg, i) => (
            <div key={i} className={`message ${msg.role}`}>
              {msg.content}
            </div>
          ))}
        </div>
        <div className="input-area">
          <input
            value={this.state.input}
            onChange={(e) => this.setState({ input: e.target.value })}
            onKeyPress={(e) => e.key === 'Enter' && this.handleSend()}
          />
          <button onClick={() => this.handleSend()}>Send</button>
        </div>
        <div className="token-usage">
          Tokens used: {this.state.tokensUsed}
        </div>
      </div>
    );
  }
}

// Feedback component
class FeedbackButtons extends React.Component {
  handleFeedback(rating) {
    fetch('/api/feedback', {
      method: 'POST',
      body: JSON.stringify({
        interactionId: this.props.interactionId,
        rating
      })
    });
  }

  render() {
    return (
      <div className="feedback">
        <button onClick={() => this.handleFeedback('thumbs-up')}>👍</button>
        <button onClick={() => this.handleFeedback('thumbs-down')}>👎</button>
      </div>
    );
  }
}

export { ChatUI, FeedbackButtons };
