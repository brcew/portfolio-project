import { useEffect, useRef, useState } from 'react';

const SESSION_STORAGE_KEY = 'hussain_ai_twin_session_id';
const GREETING_MESSAGE =
  "Hi! I'm Hussain's AI twin. Ask me about his AI projects, tech stack, or internship availability.";

function getOrCreateSessionId() {
  const createId = () =>
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `sess_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;

  try {
    const existing = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (existing) return existing;
    const nextId = createId();
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, nextId);
    return nextId;
  } catch {
    return createId();
  }
}

export default function AiTwinChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([
    { id: 'greeting', role: 'assistant', content: GREETING_MESSAGE, isGreeting: true },
  ]);

  const [sessionId] = useState(() =>
    typeof window !== 'undefined' ? getOrCreateSessionId() : ''
  );
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      inputRef.current?.focus();
    }
  }, [isOpen, messages, isLoading]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const history = messages
      .filter((msg) => !msg.isGreeting && !msg.isError)
      .slice(-12)
      .map(({ role, content }) => ({ role, content }));

    const userMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          sessionId: sessionId || getOrCreateSessionId(),
          history,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || typeof data?.reply !== 'string' || !data.reply.trim()) {
        throw new Error(data?.error || 'Unable to reach AI service');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: data.reply.trim(),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: 'assistant',
          content:
            'Sorry, I had trouble connecting right now. Please try again in a moment, or reach out to Hussain on LinkedIn at linkedin.com/in/brcew.',
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {isOpen && (
        <section
          aria-label="Hussain's AI Twin chat"
          className="mb-3 flex h-[460px] max-h-[calc(100vh-6rem)] w-[min(calc(100vw-2.5rem),370px)] flex-col overflow-hidden rounded-2xl border border-[#84cc16]/35 bg-[#111111] text-white shadow-[0_20px_50px_rgba(0,0,0,0.75)]"
        >
          <header className="flex items-center justify-between border-b border-white/10 bg-[#161616] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span
                className="h-2.5 w-2.5 rounded-full bg-[#a3e635] shadow-[0_0_8px_#84cc16]"
                aria-hidden="true"
              />
              <div>
                <h2 className="font-headline text-sm font-semibold tracking-tight text-white">
                  Hussain&apos;s AI Twin
                </h2>
                <p className="font-mono text-[11px] text-[#a3e635]/85">
                  Recruiter &amp; Portfolio Assistant
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white/70 transition-colors hover:bg-white/10 hover:text-[#a3e635] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a3e635]"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>
          </header>

          <div
            className="flex-1 space-y-3 overflow-y-auto px-4 py-3.5 text-sm leading-relaxed"
            role="log"
            aria-live="polite"
          >
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 whitespace-pre-wrap break-words ${
                      isUser
                        ? 'rounded-br-sm bg-[#84cc16] font-medium text-[#111111]'
                        : msg.isError
                          ? 'rounded-bl-sm border border-red-400/30 bg-[#1a1515] text-red-200'
                          : 'rounded-bl-sm border border-white/10 bg-[#1b1b1b] text-white/90'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm border border-[#84cc16]/25 bg-[#1b1b1b] px-3.5 py-2.5 font-mono text-xs text-[#a3e635]">
                  <span
                    className="h-2 w-2 animate-pulse rounded-full bg-[#a3e635]"
                    aria-hidden="true"
                  />
                  Thinking...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-white/10 bg-[#161616] p-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about projects, skills, availability..."
              aria-label="Message Hussain's AI Twin"
              disabled={isLoading}
              className="min-w-0 flex-1 rounded-xl border border-white/15 bg-[#111111] px-3.5 py-2 text-sm text-white placeholder:text-white/40 focus:border-[#a3e635] focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#84cc16] px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-wide text-[#111111] transition-colors hover:bg-[#a3e635] disabled:cursor-not-allowed disabled:opacity-45"
            >
              Send
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close Ask My AI chat' : 'Open Ask My AI chat'}
        className="inline-flex items-center gap-2 rounded-full border border-[#a3e635]/50 bg-[#111111] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#a3e635] shadow-[0_8px_28px_rgba(0,0,0,0.65),0_0_16px_rgba(132,204,22,0.22)] transition-all duration-200 hover:border-[#a3e635] hover:bg-[#84cc16] hover:text-[#111111] active:scale-[0.97]"
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          {isOpen ? 'close' : 'smart_toy'}
        </span>
        <span>Ask My AI</span>
      </button>
    </div>
  );
}
