import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, MessageSquare, Copy, RefreshCw, ThumbsUp, ThumbsDown, Bot, User } from 'lucide-react';
import { mockChatMessages, suggestedPrompts } from '../utils/mockData.js';

const AI_RESPONSES = {
  default: "I'm here to help you with your notes! I can summarize them, explain concepts, quiz you, or help you organize your thoughts. What would you like to explore?",
  explain: "Great question! Let me break this down for you in simple terms. The core concept revolves around focused, distraction-free work that allows you to master complex skills and produce better results. Think of it as going deep rather than wide — one thing at a time, with full attention.",
  quiz: "Let's test your knowledge! Here's a quick quiz:\n\n**Question 1:** What are the two types of work Newport identifies?\nA) Deep work and shallow work\nB) Hard work and easy work\nC) Creative work and routine work\n\n**Question 2:** What is 'attention residue'?\nA) The mental effort needed to start a task\nB) Cognitive fragments left from a previous task that impair focus\nC) The result of deep work sessions\n\nTake your time and reply with your answers!",
  flashcards: "Here are some flashcards based on your notes:\n\n**Card 1**\nFront: What is deep work?\nBack: Focused, distraction-free work on cognitively demanding tasks\n\n**Card 2**\nFront: Name the 4 deep work philosophies\nBack: Monastic, Bimodal, Rhythmic, Journalistic\n\n**Card 3**\nFront: What is attention residue?\nBack: Cognitive fragments from a previous task that impair performance on the next\n\n**Card 4**\nFront: Why is deep work a 'superpower'?\nBack: It's increasingly rare while simultaneously increasing in value",
  simplify: "Here's the simplified version:\n\nDeep work = working with full focus, no distractions.\n\nWhy it matters: Most people can't do it anymore (thanks phones 📱), so if you can — you win.\n\nHow to practice:\n1. Block off distraction-free time\n2. Start small (30 min), build up\n3. Treat focus like a muscle — train it daily\n\nBottom line: Less time, better results. That's the deal.",
};

function TypingIndicator() {
  return (
    <div className="flex items-end gap-3">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500/30 to-blue-600/30 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
        <Bot className="w-4 h-4 text-cyan-400" />
      </div>
      <div className="glass border border-white/8 rounded-2xl rounded-bl-sm px-4 py-3">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-cyan-400/60 typing-dot" />
          <div className="w-2 h-2 rounded-full bg-cyan-400/60 typing-dot" />
          <div className="w-2 h-2 rounded-full bg-cyan-400/60 typing-dot" />
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ message }) {
  const [liked, setLiked] = useState(null);
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`flex items-end gap-3 group ${isUser ? 'flex-row-reverse' : ''}`}>
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105 ${
        isUser
          ? 'bg-gradient-to-br from-cyan-400 to-blue-600 text-white text-xs font-semibold'
          : 'bg-gradient-to-br from-cyan-500/30 to-blue-600/30 border border-cyan-500/20'
      }`}>
        {isUser ? 'AJ' : <Bot className="w-4 h-4 text-cyan-400" />}
      </div>

      <div className={`max-w-[80%] space-y-1 ${isUser ? 'items-end' : 'items-start'} flex flex-col`}>
        {/* Bubble */}
        <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
          isUser
            ? 'bg-gradient-to-br from-cyan-500/30 to-blue-600/20 border border-cyan-500/20 text-white rounded-br-sm'
            : 'glass border border-white/8 text-slate-300 rounded-bl-sm'
        }`}>
          <div className="whitespace-pre-wrap">{message.content}</div>
        </div>

        {/* Actions */}
        <div className={`flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity ${isUser ? 'flex-row-reverse' : ''}`}>
          <span className="text-xs text-slate-600">{message.timestamp}</span>
          {!isUser && (
            <>
              <button onClick={handleCopy} className="p-1 rounded text-slate-600 hover:text-slate-300 transition-colors">
                <Copy className="w-3 h-3" />
              </button>
              <button
                onClick={() => setLiked(l => l === true ? null : true)}
                className={`p-1 rounded transition-colors ${liked === true ? 'text-emerald-400' : 'text-slate-600 hover:text-slate-300'}`}
              >
                <ThumbsUp className="w-3 h-3" />
              </button>
              <button
                onClick={() => setLiked(l => l === false ? null : false)}
                className={`p-1 rounded transition-colors ${liked === false ? 'text-rose-400' : 'text-slate-600 hover:text-slate-300'}`}
              >
                <ThumbsDown className="w-3 h-3" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ChatPage() {
  const [messages, setMessages] = useState(mockChatMessages);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const getResponse = (msg) => {
    const lower = msg.toLowerCase();
    if (lower.includes('quiz') || lower.includes('test')) return AI_RESPONSES.quiz;
    if (lower.includes('flashcard')) return AI_RESPONSES.flashcards;
    if (lower.includes('simplify') || lower.includes('simple')) return AI_RESPONSES.simplify;
    if (lower.includes('explain') || lower.includes('concept') || lower.includes('what')) return AI_RESPONSES.explain;
    return AI_RESPONSES.default;
  };

  const sendMessage = (text) => {
    if (!text.trim() || loading) return;

    const userMsg = {
      id: Date.now(),
      role: 'user',
      content: text.trim(),
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
    };

    setMessages(ms => [...ms, userMsg]);
    setInput('');
    setLoading(true);

    const delay = 1200 + Math.random() * 1000;
    setTimeout(() => {
      const aiMsg = {
        id: Date.now() + 1,
        role: 'assistant',
        content: getResponse(text),
        timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      };
      setMessages(ms => [...ms, aiMsg]);
      setLoading(false);
    }, delay);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const handleReset = () => {
    setMessages([{
      id: Date.now(),
      role: 'assistant',
      content: "Chat cleared! I'm ready to help you with your notes. Ask me anything!",
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
    }]);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 flex-shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-white">AI Chat Assistant</h2>
          <p className="text-slate-400 text-sm mt-0.5">Ask questions about your notes, get explanations, or generate study content.</p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-4 py-2 glass border border-white/8 rounded-xl text-sm text-slate-400 hover:text-white hover:border-white/15 transition-all"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span className="hidden sm:block">New Chat</span>
        </button>
      </div>

      {/* Chat area */}
      <div className="flex-1 glass rounded-2xl border border-white/5 flex flex-col overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-5">
          {messages.map(message => (
            <MessageBubble key={message.id} message={message} />
          ))}
          {loading && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested prompts */}
        {messages.length <= 3 && !loading && (
          <div className="px-4 md:px-6 pb-2 flex-shrink-0">
            <p className="text-xs text-slate-500 mb-2">Suggested prompts</p>
            <div className="flex flex-wrap gap-2">
              {suggestedPrompts.map(prompt => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  className="flex items-center gap-1.5 px-3 py-1.5 glass border border-white/8 rounded-full text-xs text-slate-400 hover:text-white hover:border-white/15 transition-all hover:bg-white/5"
                >
                  <Sparkles className="w-2.5 h-2.5 text-cyan-400" />
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-white/5 flex-shrink-0">
          <div className="flex items-end gap-3">
            <div className="flex-1 relative">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={e => {
                  setInput(e.target.value);
                  e.target.style.height = 'auto';
                  e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
                }}
                onKeyDown={handleKeyDown}
                placeholder="Ask about your notes... (Enter to send, Shift+Enter for new line)"
                rows={1}
                className="w-full glass border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all resize-none leading-relaxed"
                style={{ maxHeight: '120px' }}
                disabled={loading}
              />
            </div>
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || loading}
              className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 text-white rounded-xl flex items-center justify-center hover:opacity-90 transition-all hover:shadow-lg hover:shadow-cyan-500/25 disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-slate-600 mt-2 text-center">AI responses are simulated for demo purposes</p>
        </div>
      </div>
    </div>
  );
}
