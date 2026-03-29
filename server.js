const express = require('express');
const app = express();
const PORT = 3000;

// When someone visits the homepage, send this response
app.get('/', (req, res) => {
  res.send('<h1>Hello World!</h1><p>My first full-stack website is running!</p>');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
