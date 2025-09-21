// This file would define the schema for a user in a database.
// For example, using Mongoose for MongoDB.
// const mongoose = require('mongoose');

// const userSchema = new mongoose.Schema({
//   username: { type: String, required: true, unique: true },
//   password: { type: String, required: true },
//   createdAt: { type: Date, default: Date.now },
// });

// const User = mongoose.model('User', userSchema);
// module.exports = User;

// --- For a simplified example without a real database ---
// We can use a simple in-memory store.

let users = [];
const generateId = () => {
  return Math.random().toString(36).substr(2, 9);
};

// Function to find a user by username
const findByUsername = (username) => {
  return users.find(user => user.username === username);
};

// Function to create a new user
const create = ({ username, password }) => {
  const newUser = {
    id: generateId(),
    username,
    password, // In a real app, this would be hashed
  };
  users.push(newUser);
  return newUser;
};

module.exports = {
  findByUsername,
  create,
};
