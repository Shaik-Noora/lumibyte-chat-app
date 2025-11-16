import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import ThemeToggle from "./components/ThemeToggle";
import LandingPage from "./components/LandingPage";

export default function App() {
  const [open, setOpen] = useState(true);

  return (
    <div
      className="h-screen grid transition-all duration-300 
      bg-white dark:bg-[#1f1f1f] overflow-hidden"
      style={{
        gridTemplateColumns: open ? "260px 1fr" : "0px 1fr",
      }}
    >
      {/* SIDEBAR */}
      <Sidebar isOpen={open} setIsOpen={setOpen} />

      {/* MAIN AREA */}
      <div className="flex flex-col w-full h-full overflow-hidden">

        {/* TOP BAR */}
        <header
          className="h-12 flex items-center px-4 border-b 
          border-gray-200 dark:border-gray-700 
          bg-white dark:bg-[#1f1f1f]"
        >
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="p-2 border rounded-md 
            bg-white dark:bg-[#1f1f1f]
            text-gray-900 dark:text-gray-100"
          >
            ☰
          </button>

          <span className="ml-3 font-semibold text-gray-900 dark:text-gray-100">
            Chat App
          </span>

          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </header>

        {/* CONTENT */}
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/chat/:sessionId" element={<ChatWindow />} />
          </Routes>
        </main>

      </div>
    </div>
  );
}
