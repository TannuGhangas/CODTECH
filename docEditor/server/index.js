// --- server/index.js ---
const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const bodyParser = require('body-parser');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: 'http://localhost:3000', // frontend URL
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(bodyParser.json());

let documentText = 'Start typing...';

// REST API fallback
app.get('/document', (req, res) => {
  res.json({ text: documentText });
});

// Socket.io real-time
io.on('connection', (socket) => {
  console.log('🟢 New user connected:', socket.id);

  // Send current doc to new user
  socket.emit('load-document', documentText);

  // When a user types
  socket.on('send-changes', (delta) => {
    documentText = delta; // update main document
    socket.broadcast.emit('receive-changes', delta); // share to all others
  });

  socket.on('disconnect', () => {
    console.log('🔴 User disconnected:', socket.id);
  });
});

server.listen(4000, () =>
  console.log('✅ Server running on http://localhost:4000')
);
