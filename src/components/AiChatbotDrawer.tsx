import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Loader2, Send, Trash2, X } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface AiChatbotDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const SUGGESTED_PROMPTS = [
  'Summarize Saurav’s experience at Synechron and CDAC',
  'Compare Saurav’s three published research papers',
  'What is the difference between Spring Boot and MERN?',
  'Give me 5 interview tips for SQL & Oracle EBS R12',
];

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: 'Hello! Ask me anything about Saurav Naik’s background, projects, research papers, or technical skills—or any general engineering, coding, or career question.',
};

export function AiChatbotDrawer({ isOpen, onClose }: AiChatbotDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const listEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setError(null);
    setIsLoading(true);

    try {
      const apiHistory = nextMessages
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, text: m.text }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiHistory }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(
          typeof data?.error === 'string'
            ? data.error
            : 'Unable to reach the assistant right now. Please try again.',
        );
      }

      if (typeof data?.reply !== 'string' || !data.reply.trim()) {
        throw new Error('Received an empty response from the assistant.');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.reply.trim(),
        },
      ]);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not connect to the AI assistant. Please try again.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setError(null);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio AI Assistant"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full flex flex-col border-l border-[#E5E2D9] dark:border-white/12 bg-[#FFFFFF] dark:bg-[#0D1018] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#E5E2D9] dark:border-white/10">
          <div>
            <h2 className="text-base font-semibold text-[#111318] dark:text-[#F4F5F7]">
              AI Assistant
            </h2>
            <p className="text-xs text-[#5A6070] dark:text-[#8E98A8]">
              Ask about Saurav’s portfolio or any topic
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              aria-label="Clear conversation"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E5E2D9] dark:border-white/12 text-[#5A6070] dark:text-[#9AA3B2] hover:text-[#111318] dark:hover:text-white cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close AI assistant"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E5E2D9] dark:border-white/12 text-[#5A6070] dark:text-[#9AA3B2] hover:text-[#111318] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Messages Feed */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-[#111318] dark:bg-[#E5B95C] text-white dark:text-[#090B10]'
                    : 'bg-[#F4F2EC] dark:bg-[#151A25] text-[#1F2430] dark:text-[#E1E6EE] border border-[#E5E2D9] dark:border-white/8'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {messages.length === 1 && (
            <div className="pt-2 space-y-2">
              <p className="text-xs font-medium text-[#5A6070] dark:text-[#8E98A8]">
                Suggested questions
              </p>
              <div className="flex flex-col gap-2">
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="text-left rounded-lg border border-[#E5E2D9] dark:border-white/10 px-3.5 py-2 text-xs text-[#3D4352] dark:text-[#C9CFD9] hover:border-[#9A6B16] dark:hover:border-[#E5B95C] transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-[#5A6070] dark:text-[#8E98A8]">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Thinking…</span>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-[#DC2626]/30 bg-[#FEE2E2] dark:bg-[#450A0A]/60 px-4 py-3 text-xs text-[#991B1B] dark:text-[#FCA5A5]"
            >
              {error}
            </div>
          )}

          <div ref={listEndRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="p-4 border-t border-[#E5E2D9] dark:border-white/10 flex items-center gap-2"
        >
          <label htmlFor="ai-chat-input" className="sr-only">
            Ask a question
          </label>
          <input
            id="ai-chat-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything…"
            disabled={isLoading}
            className="flex-1 rounded-lg border border-[#D4D0C5] dark:border-white/15 bg-[#F7F6F2] dark:bg-[#0B0E16] px-3.5 py-2.5 text-sm text-[#111318] dark:text-[#F4F5F7] placeholder:text-[#7B8294] focus:outline-none focus:border-[#9A6B16] dark:focus:border-[#E5B95C]"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            aria-label="Send message"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#9A6B16] hover:bg-[#825911] dark:bg-[#E5B95C] dark:hover:bg-[#F0C871] text-white dark:text-[#090B10] disabled:opacity-45 cursor-pointer transition-colors shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </aside>
    </div>
  );
}
