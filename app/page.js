
"use client";

import { useState } from "react";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage(e) {
    e.preventDefault();

    if (!input.trim() || loading) return;

    const userMessage = {
      role: "user",
      content: input.trim(),
    };

    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      const aiMessage = {
        role: "assistant",
        content: data.reply,
      };

      setMessages([...updatedMessages, aiMessage]);

    } catch (error) {
      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: "Sorry, I couldn't get a response. Please try again.",
        },
      ]);

      console.error("Chat error:", error);

    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col">

      {/* Header */}
      <header className="p-5 border-b border-gray-800 text-center">
        <h1 className="text-3xl font-bold text-blue-400">
          SmartChat AI
        </h1>
        <p className="text-gray-400 text-sm mt-2">
          Your AI-powered personal assistant
        </p>
      </header>

      {/* Chat Messages */}
      <section className="flex-1 w-full max-w-3xl mx-auto p-4 overflow-y-auto">

        {messages.length === 0 && (
          <div className="text-center mt-32">
            <h2 className="text-3xl font-semibold mb-4">
              Hello! Welcome to SmartChat AI
            </h2>
            <p className="text-gray-400">
              Ask me anything. I'm here to help!
            </p>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`mb-5 flex ${
              message.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div
              className={`max-w-[80%] p-4 rounded-2xl ${
                message.role === "user"
                  ? "bg-blue-600"
                  : "bg-gray-800"
              }`}
            >
              <p className="text-xs text-gray-300 mb-2">
                {message.role === "user" ? "You" : "SmartChat AI"}
              </p>

              <p className="whitespace-pre-wrap break-words">
                {message.content}
              </p>
            </div>
          </div>
        ))}

        {loading && (
          <p className="text-gray-400 text-sm mb-4">
            SmartChat AI is thinking...
          </p>
        )}

      </section>

      {/* Message Input */}
      <footer className="w-full max-w-3xl mx-auto p-4">
        <form
          onSubmit={sendMessage}
          className="flex gap-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message here..."
            disabled={loading}
            className="flex-1 rounded-xl bg-gray-800 border border-gray-700 p-4 outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 px-6 rounded-xl font-semibold"
          >
            Send
          </button>
        </form>

        <p className="text-center text-gray-500 text-xs mt-3">
          Powered by Gemini AI
        </p>
      </footer>

    </main>
  );
}

