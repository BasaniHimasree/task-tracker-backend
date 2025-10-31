const express = require('express');
const cors = require('cors');
const app = express();
const tasksRouter = require('./src/routes/tasks.router');
const insightService = require('./src/services/insight.service');

app.use(cors());
app.use(express.json());

// Routes
app.use('/tasks', tasksRouter);

app.get('/insights', (req, res) => {
  try {
    const result = insightService.getInsights();
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to compute insights' });
  }
});

// ✅ Add this route for the root URL
app.get('/', (req, res) => {
  res.send('✅ Task Tracker API is running successfully!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
