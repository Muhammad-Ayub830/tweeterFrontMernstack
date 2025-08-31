'use client'
import { useEffect, useState } from "react";
import Login from "../login/page";

export default function MessagesPage() {
  const [messages, setMessages] = useState([]);

 useEffect(() => {
  const fetchMessages = async () => {
    const res = await fetch("https://merntweeterclone-production.up.railway.app/messages");
    const data = await res.json();
    setMessages(data);
  };

  fetchMessages(); // fetch once

  const interval = setInterval(fetchMessages, 3000); // every 3 sec
  return () => clearInterval(interval);
}, []);

  return (
    <div>
      <h1>Messages from Database</h1>
      {messages.length === 0 ? (
        <p>No messages yet</p>
      ) : (
        <ul>
          {messages.map((msg) => (
            <li key={msg._id}>
              <strong>{msg.name}:</strong> {msg.message}
            </li>
          ))}
          <Login />
        </ul>
        
      )}
    </div>
  );
}
