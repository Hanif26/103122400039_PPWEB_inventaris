import { useState } from "react";
import type { FormEvent } from "react";
import { sendChatMessage } from "./api";

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
};

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Halo! Saya asisten inventaris. Silakan tanyakan tentang produk, stok, atau kategori.",
    },
  ]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = input.trim();

    if (!message || loading) return;

    setInput("");
    setError("");
    setMessages((previous) => [...previous, { role: "user", text: message }]);
    setLoading(true);

    try {
      const result = await sendChatMessage(message);
      setMessages((previous) => [
        ...previous,
        { role: "assistant", text: result.reply },
      ]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal menghubungi chatbot.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="chatbot-widget">
      {open && (
        <section className="chatbot-panel">
          <header className="chatbot-header">
            <div>
              <strong>Asisten Inventaris</strong>
              <small>Didukung Gemini AI</small>
            </div>
            <button type="button" onClick={() => setOpen(false)}>×</button>
          </header>

          <div className="chatbot-messages">
            {messages.map((message, index) => (
              <div key={index} className={`chat-message ${message.role}`}>
                {message.text}
              </div>
            ))}
            {loading && (
              <div className="chat-message assistant">Sedang mengetik...</div>
            )}
          </div>

          {error && <p className="chatbot-error">{error}</p>}

          <form className="chatbot-form" onSubmit={handleSubmit}>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Tanyakan tentang inventaris..."
              disabled={loading}
            />
            <button type="submit" disabled={!input.trim() || loading}>
              Kirim
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="chatbot-toggle"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Tutup Chat" : "Chat AI"}
      </button>
    </div>
  );
}
