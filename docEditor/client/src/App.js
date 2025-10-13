// --- client/src/App.js ---
import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import './App.css';


// The connection remains the same
const socket = io('http://localhost:4000');

function App() {
  const [text, setText] = useState('');

  // Load initial document from server
  useEffect(() => {
    // Request document load upon connection (if you haven't done this server-side)
    // socket.emit('get-document'); 

    socket.on('load-document', (data) => {
      setText(data);
    });

    // When receiving edits from others
    socket.on('receive-changes', (data) => {
      setText(data);
      // Optional: Add a visual cue for received changes (e.g., a brief flash)
    });

    return () => {
      socket.off('load-document');
      socket.off('receive-changes');
    };
  }, []);

  // Send changes while typing
  const handleChange = (e) => {
    const value = e.target.value;
    setText(value);
    socket.emit('send-changes', value);
  };

  /* * HIFI Enhancements are primarily in the JSX and suggested CSS structure:
   * 1. Cleaner main container.
   * 2. Modernized header.
   * 3. Focus on the editor with an elevated feel (shadows/depth).
   * 4. Placeholder text improvement.
   * 5. Status indicator (to show connection state - a basic one).
  */

  return (
    // Suggested className for a modern, centered layout
    <div className="app-main-container"> 
      
      <header className="app-header">
        {/* Modernized Title/Branding */}
        <h1 className="app-title">
          <span role="img" aria-label="document">📄</span> Collaborative Editor
        </h1>
        {/* Basic Status Indicator */}
        <div className={`connection-status ${socket.connected ? 'connected' : 'disconnected'}`}>
            {socket.connected ? 'Live' : 'Connecting...'}
        </div>
      </header>

      <main className="editor-main-content">
        <div className="editor-panel">
          <textarea
            className="realtime-textarea" // Specific class for styling
            value={text}
            onChange={handleChange}
            placeholder="Start drafting your document here. All changes are saved and synced in real-time..."
            spellCheck="false" // Often useful for code/collaboration editors
          />
        </div>
      </main>
      
      {/* Optional Footer/Metadata */}
      <footer className="app-footer">
          Real-Time Sync via Socket.io
      </footer>
      
    </div>
  );
}

export default App;