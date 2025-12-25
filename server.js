const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Static files
app.use('/public', express.static(path.join(__dirname, 'public')));

// Time-check middleware
function workingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 6 = Saturday
  const hour = now.getHours(); // 0-23

  const isWeekday = day >= 1 && day <= 5;
  const inHours = hour >= 9 && hour < 17; // 9:00 <= hour < 17:00

  if (isWeekday && inHours) return next();

  // Outside working hours - render closed page
  res.status(503).render('closed', {
    message: 'This site is available Monday–Friday, 9:00–17:00 (server local time).',
    now: now.toString()
  });
}

// Apply middleware globally
app.use(workingHours);

// Routes
app.get('/', (req, res) => {
  res.render('index', { title: 'Home' });
});

app.get('/services', (req, res) => {
  res.render('services', { title: 'Our Services' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact us' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
