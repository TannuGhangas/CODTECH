// import React, { useState, useRef } from 'react';

// function MessageInput({ onSendMessage, onTyping }) {
//   const [input, setInput] = useState('');
//   const typingTimeoutRef = useRef(null);

//   const handleChange = (e) => {
//     const value = e.target.value;
//     setInput(value);

//     // Typing indicator logic
//     if (typingTimeoutRef.current) {
//       clearTimeout(typingTimeoutRef.current);
//     }

//     if (value.length > 0) {
//       onTyping(true);
//       typingTimeoutRef.current = setTimeout(() => {
//         onTyping(false);
//       }, 1000); // Stop typing after 1 second of no input
//     } else {
//       onTyping(false);
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onSendMessage(input);
//     setInput('');
//     if (typingTimeoutRef.current) {
//       clearTimeout(typingTimeoutRef.current);
//       onTyping(false);
//     }
//   };

//   return (
//     <form className="message-input-form" onSubmit={handleSubmit}>
//       <input
//         type="text"
//         value={input}
//         onChange={handleChange}
//         placeholder="Type a message..."
//         className="message-input"
//       />
//       <button type="submit" className="send-button">
//         Send
//       </button>
//     </form>
//   );
// }

// export default MessageInput;


import React, { useState, useRef } from 'react';

function MessageInput({ onSendMessage, onTyping }) {
  const [input, setInput] = useState('');
  const typingTimeoutRef = useRef(null);

  const handleChange = (e) => {
    const value = e.target.value;
    setInput(value);

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);

    if (value.length > 0) {
      onTyping(true);
      typingTimeoutRef.current = setTimeout(() => onTyping(false), 1000);
    } else {
      onTyping(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSendMessage(input);
    setInput('');
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
      onTyping(false);
    }
  };

  return (
    <form className="message-input-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={input}
        onChange={handleChange}
        placeholder="Type a message..."
        className="message-input"
      />
      <button type="submit" className="send-button">▶</button>
    </form>
  );
}

export default MessageInput;
