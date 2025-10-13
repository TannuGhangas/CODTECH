const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] },
});

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
  res.send('<h1>Real-Time Chat Backend Running!</h1>');
});

// Track online users with name
let onlineUsers = {}; // { socketId: { userId, name } }

io.on('connection', (socket) => {
  console.log('New user connected:', socket.id);

  // Set user name when they join
  socket.on('setUserName', ({ userId, userName }) => {
    onlineUsers[socket.id] = { userId, name: userName };
    io.emit('updateUsers', Object.values(onlineUsers)); // send names to all clients
  });

  // Listen for messages
  socket.on('sendMessage', (message) => {
    io.emit('message', message);
  });

  // Typing indicator
  socket.on('typing', (isTyping) => {
    socket.broadcast.emit('typing', isTyping);
  });

  // Mark messages as read
  socket.on('messageRead', ({ messageId }) => {
    io.emit('messageRead', { messageId });
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    delete onlineUsers[socket.id];
    io.emit('updateUsers', Object.values(onlineUsers));
  }); 
});

const PORT = 4000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));




// const express = require('express');
// const http = require('http');
// const socketIo = require('socket.io');
// const cors = require('cors');

// // Import the auth routes
// const authRoutes = require('./routes/auth');

// // Create an Express application
// const app = express();
// // Create an HTTP server from the Express app
// const server = http.createServer(app);

// // Configure CORS for Socket.IO
// const io = socketIo(server, {
//   cors: {
//     origin: "*", // Allow all origins for simplicity in development
//     methods: ["GET", "POST"]
//   }
// });

// // Middleware to parse JSON bodies
// app.use(express.json());
// app.use(cors());

// // A simple root route to check if the server is running
// app.get('/', (req, res) => {
//   res.send('<h1>Real-Time Chat Backend is running!</h1>');
// });

// // Use the auth routes for API endpoints
// app.use('/api/auth', authRoutes);

// // A placeholder for tracking online users
// let onlineUsers = {};

// // Handle Socket.IO connections
// io.on('connection', (socket) => {
//   console.log('A new user connected:', socket.id);

//   // Add the new user to the onlineUsers object
//   onlineUsers[socket.id] = socket.id;
//   // Broadcast the updated user list to everyone
//   io.emit('updateUsers', Object.keys(onlineUsers));

//   // Listen for 'sendMessage' events from the client
//   socket.on('sendMessage', (message) => {
//     console.log('Message received:', message);
//     // Broadcast the message object to all connected clients
//     io.emit('message', message);
//   });

//   // Listen for 'typing' events from the client
//   socket.on('typing', (isTyping) => {
//     // Broadcast the typing status to all other clients
//     socket.broadcast.emit('typing', isTyping);
//   });

  

//   // Handle client disconnections
//   socket.on('disconnect', () => {
//     console.log('User disconnected:', socket.id);
//     // Remove the disconnected user from the list
//     delete onlineUsers[socket.id];
//     // Broadcast the updated user list
//     io.emit('updateUsers', Object.keys(onlineUsers));
//   });
// });

// const PORT = process.env.PORT || 4000;

// server.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });
