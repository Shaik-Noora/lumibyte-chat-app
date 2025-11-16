import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ChatInput from "./ChatInput";
import TableResponse from "./TableResponse";

export default function ChatWindow() {
  const { sessionId } = useParams();
  const [messages, setMessages] = useState([]);

  // Load conversation history when sessionId changes
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/session/${sessionId}`);
        const data = await res.json();

        const history = Array.isArray(data)
          ? data
          : Array.isArray(data.messages)
          ? data.messages
          : [];

        setMessages(history);
      } catch (err) {
        console.error("Error loading session:", err);
        setMessages([]);
      }
    })();
  }, [sessionId]);

  // Append new messages (called from ChatInput)
  const appendMessages = (newMsgs) => {
    setMessages((prev) => [...prev, ...newMsgs]);
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#131313]">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 flex flex-col items-center">
        <div className="w-full max-w-3xl space-y-4">
          {messages.map((msg, idx) => (
            <MessageBubble key={idx} msg={msg} />
          ))}

          {messages.length === 0 && (
            <p className="text-center text-sm text-gray-500 dark:text-gray-400">
              No messages yet. Say something to start the conversation.
            </p>
          )}
        </div>
      </div>

      {/* Input */}
      <ChatInput sessionId={sessionId} onAppend={appendMessages} />
    </div>
  );
}

import AnswerFeedback from "./AnswerFeedback"; // make sure this import exists

function MessageBubble({ msg, idx }) {
  const isUser = msg.role === "user";

  return (
    <div className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-xl p-3 rounded-xl text-sm border
          ${
            isUser
              ? "bg-white dark:bg-[#2a2a2a] text-black dark:text-gray-100 border-gray-300 dark:border-gray-700"
              : "bg-[#f7f7f8] dark:bg-[#1f1f1f] text-gray-900 dark:text-gray-100 border-gray-200 dark:border-gray-700"
          }
        `}
      >
        {/* Message text */}
        {msg.text && <p className="whitespace-pre-wrap">{msg.text}</p>}

        {/* Table response (if any) */}
        {Array.isArray(msg.table) && msg.table.length > 0 && (
          <TableResponse data={msg.table} />
        )}

        {/* Feedback for bot messages only */}
        {!isUser && <AnswerFeedback
  onLike={(liked) => {
    console.log("Liked:", msg);
  }}
  onDislike={(disliked) => {
    console.log("Disliked:", msg);
  }}
/>
}
      </div>
    </div>
  );
}

