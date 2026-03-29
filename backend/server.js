const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// Register
app.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  db.query(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, email, password],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.send("User Registered");
    }
  );
});

// Login
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=? AND password=?",
    [email, password],
    (err, result) => {
      if (err) return res.status(500).send(err);
      if (result.length > 0) {
        res.send(result[0]);
      } else {
        res.send("Invalid Credentials");
      }
    }
  );
});

// Create Shift
app.post("/shift", (req, res) => {
  const { userId, start, end } = req.body;

  db.query(
    "INSERT INTO shifts (user_id, start_time, end_time) VALUES (?, ?, ?)",
    [userId, start, end],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("Shift Added");
    }
  );
});

// Get Shifts
app.get("/shifts/:userId", (req, res) => {
  const userId = req.params.userId;

  db.query(
    "SELECT * FROM shifts WHERE user_id=?",
    [userId],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.send(result);
    }
  );
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});