
// import React from 'react';

// function Message({ message, isCurrentUser }) {
//   const messageClass = isCurrentUser ? 'message-sent-by-me' : 'message-sent-by-other';
  
//   return (
//     <div className={`message-container ${messageClass}`}>
//       <div className="message-sender-name">
//         {isCurrentUser ? 'You' : message.senderName}
//       </div>
//       <div className="message-bubble">
//         {message.text}
//       </div>
//     </div>
//   );
// }

// export default Message;


import React from 'react';

function Message({ message, isCurrentUser }) {
  return (
    <div
      className={`message-container ${
        isCurrentUser ? 'message-sent-by-me' : 'message-sent-by-other'
      }`}
    >
      {/* Show name above bubble */}
      <div className="message-sender-name">
        {isCurrentUser ? 'You' : message.senderName}
      </div>

      <div className="message-bubble">{message.text}</div>

      {/* Read / Unread placeholder */}
      <div className="message-status">
        {isCurrentUser ? (message.read ? '✓✓' : '✓') : null}
      </div>
    </div>
  );
}

export default Message;


