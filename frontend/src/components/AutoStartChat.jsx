import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AutoStartChat() {
  const navigate = useNavigate();

  useEffect(() => {
    const create = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/new-chat");
        const data = await res.json();
        navigate(`/chat/${data.sessionId}`);
      } catch (err) {
        console.error("Auto-start error:", err);
      }
    };

    create();
  }, [navigate]);

  return null; // nothing to show
}
