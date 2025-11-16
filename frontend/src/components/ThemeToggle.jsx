import { useEffect, useState } from "react";
import { FiSun, FiMoon } from "react-icons/fi";

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="p-2 rounded-md border border-gray-300 dark:border-gray-600
                 bg-gray-200 dark:bg-[#333] hover:bg-gray-300 
                 dark:hover:bg-[#444] transition"
    >
      {dark ? <FiSun className="text-yellow-400" /> : <FiMoon />}
    </button>
  );
}
