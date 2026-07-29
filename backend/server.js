const express = require('express');
const app = express();
app.use(express.json());

let todos = ['Learn Docker', 'Learn Jenkins'];

app.get('/api/todos', (req, res) => res.json(todos));

app.post('/api/todos', (req, res) => {
  todos.push(req.body.task);
  res.json(todos);
});

app.listen(3000, () => console.log('Backend running on port 3000'));