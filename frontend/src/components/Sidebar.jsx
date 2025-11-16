import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function Sidebar({ isOpen, setIsOpen }) {
  const [sessions, setSessions] = useState([]);
  const navigate = useNavigate();

  const username = "Guest User"; // FIXED NAME

  const fetchSessions = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/sessions");
      const data = await res.json();
      setSessions(data);
    } catch (err) {
      console.error("Error loading sessions:", err);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const createChat = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/new-chat");
      const data = await res.json();
      await fetchSessions();
      navigate(`/chat/${data.sessionId}`);
      setIsOpen(false);
    } catch (err) {
      console.error("New chat error:", err);
    }
  };

  return (
    <aside
      className="h-full w-64 overflow-y-auto
      bg-gray-100 dark:bg-[#111]
      border-r border-gray-300 dark:border-gray-700
      transition-all duration-300"
      style={{
        width: isOpen ? "260px" : "0px",
        opacity: isOpen ? 1 : 0,
        pointerEvents: isOpen ? "auto" : "none"
      }}
    >
      <div className="h-full flex flex-col">

        {/* HEADER */}
        <div className="flex items-center justify-between p-4 border-b border-gray-300 dark:border-gray-700">
          <span className="font-semibold text-gray-900 dark:text-gray-100">
            Chat App
          </span>

          <button
            className="md:hidden text-xl p-2 text-gray-900 dark:text-gray-100"
            onClick={() => setIsOpen(false)}
          >
            ✖
          </button>
        </div>

        {/* NEW CHAT */}
        <div className="p-4">
          <button
            onClick={createChat}
            className="w-full py-3 rounded-lg
            bg-white dark:bg-[#222]
            text-gray-900 dark:text-gray-200
            border border-gray-300 dark:border-gray-600
            hover:bg-gray-200 dark:hover:bg-[#333]"
          >
            + New Chat
          </button>
        </div>

        {/* RECENT CHATS */}
        <div className="px-4 flex-1 overflow-y-auto">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
            Recent Chats
          </p>

          {sessions.map((s) => (
            <button
              key={s.id}
              onClick={() => {
                navigate(`/chat/${s.id}`);
                setIsOpen(false);
              }}
              className="w-full p-3 mb-2 rounded-lg text-left
              bg-white dark:bg-[#222]
              text-gray-900 dark:text-gray-200
              border border-gray-300 dark:border-gray-600
              hover:bg-gray-200 dark:hover:bg-[#333]"
            >
              {s.title}
            </button>
          ))}
        </div>

        {/* USER PROFILE */}
        <div className="mt-auto p-4 border-t border-gray-300 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <img
              src="https://i.pravatar.cc/40"
              alt="Avatar"
              className="w-10 h-10 rounded-full border border-gray-400 dark:border-gray-600"
            />
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                {username}
              </p>
              <button className="text-xs text-blue-600 dark:text-blue-400 hover:underline">
                Settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
