import './App.css';
import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

function App() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");

  const responseRef = useRef(); // ✅ here

  const sendPrompt = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/api/chat/${encodeURIComponent(prompt)}`
      );

      setResponse(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    responseRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [response]);

  return (
    <div className="app">
      <div className="container">
        <h1>🤖 AI Chat App</h1>

        <textarea
          placeholder="Ask anything..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />

        <button onClick={sendPrompt}>🚀 Send</button>

        <div className="response-box">
          <h3>Response</h3>
          <p>{response}</p>
          <div ref={responseRef}></div> {/* ✅ keep this */}
        </div>
      </div>
    </div>
  );
}

export default App;