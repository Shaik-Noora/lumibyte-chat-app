import { useState } from "react";

export default function ChatInput({ sessionId, onAppend }) {
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || !sessionId) return;

    setSending(true);

    // local echo user message
    const userMsg = { role: "user", text: trimmed };

    try {
      const res = await fetch(`http://localhost:5000/api/chat/${sessionId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });

      const data = await res.json();
      const botMsg = {
        role: "bot",
        text: data.text || "",
        table: data.table || [],
      };

      onAppend([userMsg, botMsg]);
      setText("");
    } catch (err) {
      console.error("Error sending message:", err);
      onAppend([userMsg, { role: "bot", text: "Something went wrong." }]);
    } finally {
      setSending(false);
    }
  };

  return (
    <form
      onSubmit={handleSend}
      className="border-t border-gray-300 dark:border-gray-800 px-4 py-3 bg-white dark:bg-[#131313]"
    >
      <div className="max-w-3xl mx-auto flex items-center gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Message..."
          className="flex-1 text-sm px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1f1f1f] text-gray-900 dark:text-gray-100"
        />
        <button
          type="submit"
          disabled={sending || !text.trim()}
          className="text-sm px-4 py-2 rounded-xl font-medium

    /* LIGHT MODE */
    bg-black text-white 

    /* DARK MODE */
    dark:bg-white dark:text-black

    /* DISABLED STATE */
    disabled:opacity-50 disabled:cursor-not-allowed

    transition-all duration-200"
        >
          {sending ? "..." : "Send"}
        </button>
      </div>
    </form>
  );
}
