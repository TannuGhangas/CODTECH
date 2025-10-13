const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Endpoint for user registration
router.post('/register', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  // Check if user already exists
  const existingUser = User.findByUsername(username);
  if (existingUser) {
    return res.status(409).json({ message: 'User already exists' });
  }

  // Create new user (password would be hashed in a real app)
  const newUser = User.create({ username, password });
  res.status(201).json({ message: 'User registered successfully', user: newUser });
});

// Endpoint for user login
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  // Find the user
  const user = User.findByUsername(username);
  if (!user || user.password !== password) {
    // In a real app, this would be a password comparison
    return res.status(401).json({ message: 'Invalid username or password' });
  }

  res.status(200).json({ message: 'Login successful', user });
});

module.exports = router;
