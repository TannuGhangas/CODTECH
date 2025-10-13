


// import React, { useState, useEffect } from 'react';
// import Chat from './components/Chat';
// import Sidebar from './components/Sidebar';
// import './styles/styles.css';

// function App() {
//   const [userName, setUserName] = useState('');
//   const [userId, setUserId] = useState('');
//   const [selectedUser, setSelectedUser] = useState(null);

//   useEffect(() => {
//     const storedName = localStorage.getItem('chatUserName');
//     if (storedName) {
//       setUserName(storedName);
//     } else {
//       const promptName = prompt('Please enter your name:');
//       if (promptName) {
//         setUserName(promptName);
//         localStorage.setItem('chatUserName', promptName);
//       }
//     }

//     setUserId(Math.random().toString(36).substr(2, 9));
//   }, []);

//   if (!userName) {
//     // Render nothing until user enters name
//     return null;
//   }

//   return (
//     <div className="app-container">
//       <Sidebar
//         userName={userName}
//         selectedUser={selectedUser}
//         onUserSelect={(user) => setSelectedUser(user)}
//       />
//       <Chat
//         userName={userName}
//         userId={userId}
//         chatUser={selectedUser}
//         onBack={() => setSelectedUser(null)}
//       />
//     </div>
//   );
// }

// export default App;


import React, { useState, useEffect } from 'react';
import Chat from './components/Chat';
import Sidebar from './components/Sidebar';
import io from 'socket.io-client';
import './styles/styles.css';

const socket = io('http://10.198.107.95:4000'); // replace with your server IP

function App() {
  const [userName, setUserName] = useState('');
  const [userId, setUserId] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);

  useEffect(() => {
    // ALWAYS ask for name on page load
    const promptName = prompt('Please enter your name:');
    if (!promptName) return; // user cancelled prompt
    setUserName(promptName);

    // Generate a unique ID for this user
    const id = Math.random().toString(36).substr(2, 9);
    setUserId(id);

    // Send user info to backend
    socket.emit('setUserName', { userId: id, userName: promptName });

    // Listen for online users from server
    socket.on('updateUsers', (users) => {
      setOnlineUsers(users);
    });

    return () => {
      socket.off('updateUsers');
    };
  }, []);

  if (!userName) return null; // prevent rendering if user cancels prompt

  return (
    <div className="app-container">
      <Sidebar
        onlineUsers={onlineUsers}
        selectedUser={selectedUser}
        onUserSelect={(user) => setSelectedUser(user)}
        currentUserName={userName}
      />
      <Chat
        userName={userName}
        userId={userId}
        chatUser={selectedUser}
        onBack={() => setSelectedUser(null)}
        socket={socket}
      />
    </div>
  );
}

export default App;
