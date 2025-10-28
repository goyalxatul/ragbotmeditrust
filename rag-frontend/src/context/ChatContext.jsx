import axios from "axios";
import { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Fetch response from RAG backend
  async function fetchResponse() {
    if (prompt.trim() === "") {
      toast.error("Write prompt");
      return;
    }

    const currentPrompt = prompt;
    setLoading(true); // ✅ Fixed here
    setPrompt("");

    try {
const { data } = await axios({
  method: "POST",
  url: "http://127.0.0.1:8001/query/upload-query",
  headers: {
    "Content-Type": "application/x-www-form-urlencoded",
    accept: "application/json",
  },
  data: new URLSearchParams({ query: currentPrompt }).toString(),
  withCredentials: true, // ✅ add this line
});


      console.log("Backend Response:", data);

      const message = {
        question: currentPrompt,
        answer: data.response.response || "No answer found",
      };

      setMessages((prev) => [...prev, message]);
      setLoading(false); // ✅ Fixed here

      console.log("Updated messages:", [...messages, message]);
    } catch (error) {
      toast.error("Something went wrong");
      console.error(error);
      setLoading(false); // ✅ Fixed here
    }
  }

  return (
    <ChatContext.Provider
      value={{
        fetchResponse,
        messages,
        prompt,
        setPrompt,
        loading,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const ChatData = () => useContext(ChatContext);
