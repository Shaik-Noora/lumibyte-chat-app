const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// IMPORTANT: Load mockData as ONE OBJECT (not destructured)
const mockData = require("./mockData");

// ---- GET: All Sessions for Sidebar ----
app.get("/api/sessions", (req, res) => {
  res.json(mockData.sessions);
});

// ---- GET: Create a New Chat Session ----
app.get("/api/new-chat", (req, res) => {
  const newId = mockData.createNewSession();

  // SAVE NEW SESSION (this was not working earlier)
  mockData.sessions.push({ id: newId, title: `New Chat ${newId}` });
  mockData.sessionHistory[newId] = [];

  res.json({ sessionId: newId });
});

// ---- GET: Get Conversation History ----
app.get("/api/session/:id", (req, res) => {
  const id = req.params.id;
  const history = mockData.sessionHistory[id];

  if (!history) {
    return res.status(404).json({ error: "Session not found." });
  }

  res.json(history);
});

// ---- POST: Send User Message → Mock Bot Reply ----
app.post("/api/chat/:id", (req, res) => {
  const id = req.params.id;
  const { question } = req.body;

  if (!mockData.sessionHistory[id]) {
    return res.status(404).json({ error: "Session not found." });
  }

  // Save user message
  mockData.sessionHistory[id].push({ role: "user", text: question });

  // --- SESSION TITLE LOGIC ---
  const sessionObj = mockData.sessions.find((s) => s.id === id);
  if (sessionObj && sessionObj.title.startsWith("New Chat")) {
    sessionObj.title = question.length > 30 
      ? question.substring(0, 30) + "..."
      : question;
  }

  // Generate mock bot reply
  const botReply = mockData.getMockBotResponse(question);

  // Save bot reply
  mockData.sessionHistory[id].push({ role: "bot", ...botReply });

  res.json(botReply);
});

// ---- Start Server ----
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Mock API running at http://localhost:${PORT}`);
});
