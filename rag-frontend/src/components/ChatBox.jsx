import React from "react";
import { ChatData } from "../context/ChatContext";

const ChatBox = () => {
  const { fetchResponse, messages, prompt, setPrompt, loading } = ChatData();

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-4">RAG Chatbot</h1>

      <div className="w-full max-w-lg bg-white shadow-lg rounded-lg p-4 h-[500px] overflow-y-auto">
        {messages.length === 0 && (
          <p className="text-gray-400 text-center mt-4">
            Start chatting with your RAG Bot 🚀
          </p>
        )}
        {messages.map((msg, i) => (
          <div key={i} className="my-2">
            <p className="font-semibold text-blue-600 text-right">
              You: {msg.question}
            </p>
            <p className="text-gray-700 bg-gray-100 p-2 rounded-md mt-1">
              Bot: {msg.answer}
            </p>
          </div>
        ))}
        {loading && <p className="text-center text-gray-500">Thinking...</p>}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          fetchResponse();
        }}
        className="flex w-full max-w-lg mt-4"
      >
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask me something..."
          className="flex-1 border border-gray-300 p-2 rounded-l-lg"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 rounded-r-lg"
          disabled={loading}
        >
          {loading ? "..." : "Send"}
        </button>
      </form>
    </div>
  );
};

export default ChatBox;
