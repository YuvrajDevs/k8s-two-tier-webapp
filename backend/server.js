const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

app.get('/api/data', (req, res) => {
  res.json({ message: 'Hello from the Backend!' });
});

app.listen(8080, () => {
  console.log('Backend server is running on port 8080');
});
