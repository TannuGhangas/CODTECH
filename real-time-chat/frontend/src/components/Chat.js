
// import React, { useState, useEffect, useRef } from 'react';
// import io from 'socket.io-client';
// import Message from './Message';
// import MessageInput from './MessageInput';
// import Sidebar from './Sidebar';

// const socket = io('http://10.198.107.95:4000');

// function Chat({ userId, userName }) {
//   const [messages, setMessages] = useState([]);
//   const [isTyping, setIsTyping] = useState(false);
//   const [onlineUsers, setOnlineUsers] = useState([]);
//   const messagesEndRef = useRef(null);
//   const [isDarkMode, setIsDarkMode] = useState(false);

//   useEffect(() => {
//     socket.on('message', (message) => {
//       setMessages((prevMessages) => [...prevMessages, message]);
//     });

//     socket.on('typing', (isTyping) => {
//       setIsTyping(isTyping);
//     });

//     socket.on('updateUsers', (users) => {
//       setOnlineUsers(users);
//     });

//     return () => {
//       socket.off('message');
//       socket.off('typing');
//       socket.off('updateUsers');
//     };
//   }, []);

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//   }, [messages]);

//   useEffect(() => {
//     if (isDarkMode) {
//       document.body.classList.add('dark-mode');
//     } else {
//       document.body.classList.remove('dark-mode');
//     }
//   }, [isDarkMode]);

//   const toggleTheme = () => {
//     setIsDarkMode(!isDarkMode);
//   };

//   const sendMessage = (text) => {
//     if (text.trim()) {
//       const message = {
//         text,
//         senderId: userId,
//         senderName: userName,
//         timestamp: new Date().toISOString(),
//       };
//       socket.emit('sendMessage', message);
//     }
//   };

//   return (
//     <div className="chat-container">
//       <div className="theme-toggle" onClick={toggleTheme}>
//         <i className="fa-solid fa-moon"></i>
//       </div>
//       <Sidebar onlineUsers={onlineUsers} />
//       <div className="message-list-container">
//         <div className="messages-list">
//           {messages.map((message, index) => (
//             <Message key={index} message={message} isCurrentUser={message.senderId === userId} />
//           ))}
//           <div ref={messagesEndRef} />
//         </div>
//         <div className="chat-footer">
//           {isTyping && <div className="typing-indicator">Someone is typing...</div>}
//           <MessageInput onSendMessage={sendMessage} onTyping={setIsTyping} />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Chat;


import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import Message from './Message';
import MessageInput from './MessageInput';

const socket = io('http://10.198.107.95:4000');

function Chat({ userId, userName, chatUser, onBack }) {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    socket.on('message', (message) => {
      setMessages((prev) => [...prev, message]);
    });

    socket.on('typing', (typing) => setIsTyping(typing));

    return () => {
      socket.off('message');
      socket.off('typing');
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const message = {
      text,
      senderId: userId,
      senderName: userName,
      timestamp: new Date().toISOString(),
      read: false,
    };
    socket.emit('sendMessage', message);
  };

  return (
    <div className={`chat-container ${!chatUser ? 'hide-on-mobile' : ''}`}>
      {chatUser && (
        <>
          <div className="chat-header">
            <button className="back-button" onClick={onBack}>← Back</button>
            <span className="user-name">{chatUser}</span>
          </div>

          <div className="messages-list">
            {messages.map((msg, idx) => (
              <Message key={idx} message={msg} isCurrentUser={msg.senderId === userId} />
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-footer">
            {isTyping && <div className="typing-indicator">Someone is typing...</div>}
            <MessageInput onSendMessage={sendMessage} onTyping={setIsTyping} />
          </div>
        </>
      )}
    </div>
  );
}

export default Chat;
