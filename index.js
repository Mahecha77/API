const express = require('express');
const cors = require('cors');
const users = require('./data/users');
const app = express();
const PORT = 3000;
app.use(cors());
app.use(express.json()); 
app.get('/users', (req, res) => {
  res.json(users);
});

app.post('/users', (req, res) => {
  const { name, phone, email, address, age, photoUrl } = req.body;
  if (!name || !phone || !email) {
    return res.status(400).json({ error: 'Faltan algunos campos requeridos... (name, phone, email).' });
  }
  const newUser = {
    id: Date.now(), 
    name,
    phone,
    email,
    address: address || '',
    age: age ? Number(age) : null,
    photoUrl: photoUrl || ''
  };
  users.unshift(newUser);
  res.status(201).json(newUser);
});

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});