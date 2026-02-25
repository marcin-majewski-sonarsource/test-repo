const express = require('express');
const mysql = require('mysql');

const app = express();
app.use(express.json());

// Security issue: hardcoded credentials
const db = mysql.createConnection({
  host: 'localhost',
  user: 'admin',
  password: 'password123',
  database: 'testdb'
});

// Security issue: SQL injection vulnerability
app.get('/user/:id', (req, res) => {
  const userId = req.params.id;
  const query = "SELECT * FROM users WHERE id = " + userId;

  db.query(query, (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

// Code smell: unused variable
app.post('/login', (req, res) => {
  const username = req.body.username;
  const password = req.body.password;
  const unusedVar = "This is never used";

  // Security issue: weak password comparison
  if (password == "admin123") {
    res.json({ success: true, token: "hardcoded-token-123" });
  } else {
    res.json({ success: false });
  }
});

// Bug: missing error handling
app.get('/data', (req, res) => {
  const data = JSON.parse(req.query.json);
  res.json(data);
});

// Code smell: cognitive complexity
function complexFunction(a, b, c, d, e) {
  if (a > 0) {
    if (b > 0) {
      if (c > 0) {
        if (d > 0) {
          if (e > 0) {
            return a + b + c + d + e;
          } else {
            return a + b + c + d;
          }
        } else {
          return a + b + c;
        }
      } else {
        return a + b;
      }
    } else {
      return a;
    }
  } else {
    return 0;
  }
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
