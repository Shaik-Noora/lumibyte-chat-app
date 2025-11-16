import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  const createNewChat = async () => {
    const res = await fetch("http://localhost:5000/api/new-chat");
    const data = await res.json();
    navigate(`/chat/${data.sessionId}`);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full px-6 text-center">

      {/* Logo / Chat icon box */}
      <div className="mb-6">
        <div className="h-20 w-20 flex items-center justify-center 
          bg-gray-200 dark:bg-[#333]
          rounded-2xl shadow">
          <span className="text-4xl">💬</span>
        </div>
      </div>

      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-semibold mb-2
        text-gray-900 dark:text-gray-100">
        Start a new chat
      </h1>

      {/* Subtitle */}
      <p className="text-gray-600 dark:text-gray-400 text-lg mb-6 max-w-xl">
        Begin a conversation or choose one from the sidebar.
      </p>

      {/* New Chat Button */}
      <button
        onClick={createNewChat}
        className="px-6 py-3 rounded-xl text-white bg-black dark:bg-white
          dark:text-black shadow hover:opacity-80 transition">
        + New Chat
      </button>

    </div>
  );
}

function PromptBox({ text }) {
  return (
    <div className="p-4 rounded-xl bg-gray-100 dark:bg-[#2a2a2a]
      border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200
      hover:bg-gray-200 dark:hover:bg-[#3a3a3a] transition cursor-pointer">
      {text}
    </div>
  );
}
