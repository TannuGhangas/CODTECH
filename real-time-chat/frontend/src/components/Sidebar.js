// import React from 'react';

// function Sidebar() {
//   return (
//     <div className="sidebar">
//       <h3 className="sidebar-header">Users Online</h3>
//       <ul className="user-list">
//         {/*
//           In a real application, this list would be populated by a
//           WebSocket event that broadcasts the current online users.
//         */}
//         <li className="user-item online">You</li>
//         <li className="user-item online">User 1</li>
//         <li className="user-item online">User 2</li>
//       </ul>
//     </div>
//   );
// }

// export default Sidebar;


import React from 'react';

function Sidebar({ onUserSelect, selectedUser, userName }) {
  // Example users; in real app, this comes from your backend
  const onlineUsers = [
    { name: 'User 1', status: 'online' },
    { name: 'User 2', status: 'online' },
    { name: 'User 3', status: 'offline' },
    { name: userName, status: 'online' }, // current user
  ];

  return (
    <div className={`sidebar ${selectedUser ? 'hide-on-mobile' : ''}`}>
      <h3 className="sidebar-header">Users Online</h3>

      {/* Optional: Search Bar */}
      <div className="sidebar-search-bar">
        <input
          type="text"
          placeholder="Search users..."
          className="search-input"
        />
      </div>

      <ul className="user-list">
        {onlineUsers.map((user, index) => (
          <li
            key={index}
            className={`user-list-item ${
              user.name === userName ? 'you' : user.status
            }`}
            onClick={() => onUserSelect(user.name)}
          >
            <div className="user-avatar" />
            <div className="user-info">
              <span className="user-name">
                {user.name === userName ? 'You' : user.name}
              </span>
              <span className="user-last-message">{user.status}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
