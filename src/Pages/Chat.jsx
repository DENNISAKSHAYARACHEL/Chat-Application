import React, { useState,useEffect } from 'react'
import { onSnapshot, query, orderBy } from 'firebase/firestore';
import { useParams } from 'react-router-dom';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

const Chat = () => {
     const { user1, user2 } = useParams();
     const chatId = [user1, user2].sort().join('_'); 
     const [message, setMessage] = useState('');
     const [messages, setMessages] = useState([]);
     const sendMessage = async ()=>{
         if (!message.trim()) return;

  const messagesRef = collection(db, 'chats', chatId, 'messages');
           await addDoc(messagesRef, {
    text: message,
    sender: user1,
    timestamp: serverTimestamp()
  });


  setMessage('');
     }
    

useEffect(() => {
  const messagesRef = collection(db, 'chats', chatId, 'messages');
  const q = query(messagesRef, orderBy('timestamp'));

  const unsubscribe = onSnapshot(q, (snapshot) => {
    const msgs = snapshot.docs.map((doc) => doc.data());
    setMessages(msgs);
  });

  return () => unsubscribe();
}, [chatId]);
  return (
    <div>
      <h2>Chat between {user1} 💬 {user2}</h2>
        <div className="chat-container">
  {messages.map((msg, i) => (
    <div
      key={i}
      className={`message-row ${
        msg.sender === user1 ? 'my-message' : 'their-message'
      }`}
    >
      <div className="message-bubble">
        {msg.text}
      </div>
    </div>
  ))}
</div>
      <input
  type="text"
  placeholder="Type your message..."
  value={message}
  onChange={(e) => setMessage(e.target.value)}
/>
<button onClick={sendMessage}>Send</button>
    </div>
  )
}

export default Chat
