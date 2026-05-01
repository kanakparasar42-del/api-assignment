const express = require('express');
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Custom Logging Middleware
app.use((req, res, next) => {
  const currentTime = new Date().toLocaleString();
  console.log(`Request received at: ${currentTime}`);
  console.log(`${req.method} ${req.url}`);
  next();
});

// Sample in-memory user data
let users = [];

// Helper function to get current time for responses
const getCurrentTime = () => new Date().toLocaleString();

// -----------------------------------------
// 1. Root route → GET /
// -----------------------------------------
app.get('/', (req, res) => {
  res.json({
    message: "Server Running",
    time: getCurrentTime()
  });
});

// -----------------------------------------
// 2. User Routes
// -----------------------------------------

// GET /users → return all users
app.get('/users', (req, res) => {
  res.json({
    message: "All Users",
    users,
    time: getCurrentTime()
  });
});

// POST /users → add new user
app.post('/users', (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      message: "Name and email required",
      time: getCurrentTime()
    });
  }

  const userExists = users.some(u => u.email === email);
  if (userExists) {
    return res.status(400).json({
      message: "User with this email already exists",
      time: getCurrentTime()
    });
  }

  const newUser = { id: users.length + 1, name, email };
  users.push(newUser);

  res.json({
    message: "User added successfully",
    user: newUser,
    time: getCurrentTime()
  });
});

// DELETE /users/:id → delete user by id
app.delete('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "User not found",
      time: getCurrentTime()
    });
  }

  const deletedUser = users.splice(index, 1);
  res.json({
    message: "User deleted successfully",
    deletedUser,
    time: getCurrentTime()
  });
});

// BONUS: GET /users/:id → specific user
app.get('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
      time: getCurrentTime()
    });
  }

  res.json({
    message: "User found",
    user,
    time: getCurrentTime()
  });
});

// -----------------------------------------
// 3. Login Route → POST /login
// -----------------------------------------
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "All fields required",
      time: getCurrentTime()
    });
  }

  if (email === "admin@gmail.com" && password === "1234") {
    return res.json({
      message: "Login Success",
      time: getCurrentTime()
    });
  }

  res.status(401).json({
    message: "Invalid Credentials",
    time: getCurrentTime()
  });
});

// -----------------------------------------
// Start Server
// -----------------------------------------
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
