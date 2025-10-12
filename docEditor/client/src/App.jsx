import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { io } from 'socket.io-client';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUsers, faSave, faPencilAlt } from '@fortawesome/free-solid-svg-icons';
import './App.css';

// Environment variable
const SERVER_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:4000';

// Toolbar configuration
const TOOLBAR_OPTIONS = [
  ['bold', 'italic', 'underline', 'strike'],
  ['blockquote', 'code-block'],
  [{ header: 1 }, { header: 2 }],
  [{ list: 'ordered' }, { list: 'bullet' }],
  [{ script: 'sub' }, { script: 'super' }],
  [{ indent: '-1' }, { indent: '+1' }],
  [{ direction: 'rtl' }],
  [{ size: ['small', false, 'large', 'huge'] }],
  [{ header: [1, 2, 3, 4, 5, 6, false] }],
  [{ color: [] }, { background: [] }],
  [{ font: [] }],
  [{ align: [] }],
  ['clean'],
  ['link', 'image']
];

const FORMATS = [
  'header', 'font', 'size',
  'bold', 'italic', 'underline', 'strike',
  'blockquote', 'code-block',
  'list', 'bullet', 'indent', 'script',
  'align', 'color', 'background',
  'link', 'image', 'direction'
];

export default function App() {
  const [docId, setDocId] = useState('my-first-document');
  const [currentId, setCurrentId] = useState('my-first-document');
  const [isConnected, setIsConnected] = useState(false);
  const [userCount, setUserCount] = useState(1);
  const [isEditorReady, setIsEditorReady] = useState(false);

  const quillRef = useRef(null);
  const socketRef = useRef(null);

  const modules = useMemo(() => ({ toolbar: TOOLBAR_OPTIONS }), []);

  // --- Socket.io & Document Lifecycle ---
  useEffect(() => {
    const socket = io(SERVER_URL);
    socketRef.current = socket;

    socket.on('connect', () => {
      setIsConnected(true);
      socket.emit('get-document', currentId);
    });

    socket.on('disconnect', () => setIsConnected(false));

    socket.on('load-document', (documentData) => {
      const editor = quillRef.current?.getEditor();
      if (editor) {
        editor.setContents(documentData);
        editor.enable();
        setIsEditorReady(true);
      }
    });

    socket.on('receive-changes', (delta) => {
      const editor = quillRef.current?.getEditor();
      editor?.updateContents(delta, 'silent');
    });

    socket.on('user-count-update', (count) => setUserCount(count));

    const interval = setInterval(() => {
      const editor = quillRef.current?.getEditor();
      if (editor && isConnected) {
        socket.emit('save-document', editor.getContents());
      }
    }, 2000);

    return () => {
      clearInterval(interval);
      socket.disconnect();
    };
  }, [currentId, isConnected]);

  // --- Handle Local Changes ---
  const handleTextChange = useCallback((content, delta, source) => {
    if (source !== 'user' || !socketRef.current) return;
    socketRef.current.emit('send-changes', delta);
  }, []);

  // --- Load/Switch Document ---
  const handleLoadDocument = () => {
    if (docId && docId !== currentId) {
      quillRef.current?.getEditor().disable();
      setIsEditorReady(false);
      setCurrentId(docId);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">
          <FontAwesomeIcon icon={faPencilAlt} /> Collaborative Editor
        </h1>
        <div className={`status-pill ${isConnected ? 'online' : 'offline'}`}>
          <div className="status-dot"></div>
          {isConnected ? 'Connected' : 'Disconnected'}
        </div>
      </header>

      <div className="control-bar">
        <div className="doc-input-group">
          <label htmlFor="doc-id-input">Document ID:</label>
          <input
            id="doc-id-input"
            value={docId}
            onChange={(e) => setDocId(e.target.value)}
            placeholder="Enter document ID..."
          />
          <button onClick={handleLoadDocument} disabled={docId === currentId}>
            Load/Switch Document
          </button>
        </div>

        <div className="info-stats">
          <span className="info-stat"><FontAwesomeIcon icon={faUsers} /> {userCount} online</span>
          <span className="info-stat"><FontAwesomeIcon icon={faSave} /> Autosave: ON</span>
          <span className="current-doc-display">Current Document: <strong>{currentId}</strong></span>
        </div>
      </div>

      <div className="editor-container">
        <ReactQuill
          ref={quillRef}
          theme="snow"
          modules={modules}
          formats={FORMATS}
          onChange={handleTextChange}
          readOnly={!isEditorReady}
          placeholder="Start collaborating..."
        />
      </div>

      <p className="footer-text">
        Powered by React, Socket.io, and Quill.
      </p>
    </div>
  );
}
