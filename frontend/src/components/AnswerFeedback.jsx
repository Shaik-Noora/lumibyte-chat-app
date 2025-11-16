import { useState } from "react";
import { FaThumbsUp, FaThumbsDown } from "react-icons/fa";

export default function AnswerFeedback({ onLike, onDislike }) {
  const [feedback, setFeedback] = useState(null); // 'up' | 'down' | null

  const toggle = (type) => {
    if (feedback === type) {
      setFeedback(null); // reset when clicking again
    } else {
      setFeedback(type);
      type === "up" ? onLike() : onDislike();
    }
  };

  return (
    <div className="flex gap-4 mt-2 text-gray-500 dark:text-gray-400 text-sm">

      {/* 👍 Show only if NOT disliked */}
      {feedback !== "down" && (
        <button
          onClick={() => toggle("up")}
          className={`transition ${
            feedback === "up" ? "text-green-500 scale-110" : "hover:text-gray-700 dark:hover:text-gray-300"
          }`}
        >
          <FaThumbsUp size={16} />
        </button>
      )}

      {/* 👎 Show only if NOT liked */}
      {feedback !== "up" && (
        <button
          onClick={() => toggle("down")}
          className={`transition ${
            feedback === "down" ? "text-red-500 scale-110" : "hover:text-gray-700 dark:hover:text-gray-300"
          }`}
        >
          <FaThumbsDown size={16} />
        </button>
      )}

    </div>
  );
}
