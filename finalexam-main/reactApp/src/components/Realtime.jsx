import React, { useEffect, useRef, useState } from "react";

const Realtime = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [userEmail, setUserEmail] = useState("anonymous");
  const socketRef = useRef(null);

  useEffect(() => {
    // Get user email from localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        setUserEmail(parsed.email || 'anonymous');
      } catch {
        // keep default
      }
    }

    const ws = new WebSocket("ws://localhost:3000");
    socketRef.current = ws;

    ws.onopen = () => {
      console.log("WebSocket connected");
    };

    ws.onmessage = (event) => {
      try {
        // Try to parse JSON first
        const data = JSON.parse(event.data);

        if (data.echo) {
          setMessages(prev => [...prev, data.echo]);
        } else if (data.time) {
          setMessages(prev => [...prev, data.time]);
        } else {
          setMessages(prev => [...prev, event.data]);
        }
      } catch {
        // Message is already prefixed by sender or SYSTEM
        setMessages(prev => [...prev, event.data]);
      }
    };

    ws.onerror = (err) => {
      console.error("WebSocket error:", err);
    };

    ws.onclose = () => {
      console.log("WebSocket disconnected");
    };

    return () => {
      ws.close();
    };
  }, []);

  const sendMessage = () => {
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      // Prefix message with user email
      const payload = `${userEmail}: ${message}`;
      socketRef.current.send(payload);
      setMessage("");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>WebSocket Demo (React)</h2>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type a message"
      />

      <button onClick={sendMessage}>Send</button>

      <ul>
        {messages.map((msg, index) => (
          <li key={index}>{msg}</li>
        ))}
      </ul>
    </div>
  );
};

export default Realtime;
