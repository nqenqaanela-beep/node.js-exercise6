const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// --- Employees Routes ---
app.get('/employees', (req, res) => {
  res.json({ message: 'List of employees' });
});

app.post('/employees', (req, res) => {
  res.json({ message: 'Employee added', data: req.body });
});

app.patch('/employees/:id', (req, res) => {
  res.json({ message: `Employee ${req.params.id} updated`, data: req.body });
});

app.delete('/employees/:id', (req, res) => {
  res.json({ message: `Employee ${req.params.id} deleted` });
});

// --- Managers Routes ---
app.get('/managers', (req, res) => {
  res.json({ message: 'List of managers' });
});

app.post('/managers', (req, res) => {
  res.json({ message: 'Manager added', data: req.body });
});

app.patch('/managers/:id', (req, res) => {
  res.json({ message: `Manager ${req.params.id} updated`, data: req.body });
});

app.delete('/managers/:id', (req, res) => {
  res.json({ message: `Manager ${req.params.id} deleted` });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
