// ---- Mock Session List ----
exports.sessions = [
  { id: "session_1", title: "First Conversation" },
  { id: "session_2", title: "Learning Fruits" },
];

// ---- Mock Conversation History ----
exports.sessionHistory = {
  session_1: [
    { role: "user", text: "Hello!" },
    { role: "bot", text: "Hi! How can I help today?" },
  ],

  session_2: [
    { role: "user", text: "Tell me about fruits" },
    {
      role: "bot",
      text: "Here’s a simple table of fruits and their colors.",
      table: [
        { fruit: "Apple", color: "Red" },
        { fruit: "Banana", color: "Yellow" },
      ],
    },
  ],
};

// ---- Generate a new random session ID ----
exports.createNewSession = () => {
  return "session_" + Math.floor(Math.random() * 100000);
};

// ---- Mock Bot Reply for POST /api/chat/:id ----
exports.getMockBotResponse = (question) => {
  return {
    text: `You asked: "${question}". Here is some mock data.`,
    table: [
      { item: "Sample A", value: 10 },
      { item: "Sample B", value: 20 },
      { item: "Sample C", value: 30 },
    ],
  };
};
