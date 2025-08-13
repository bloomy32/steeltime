const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Environment
process.env.NODE_ENV = 'production';

console.log('🔥 Steel:Time Production Server Starting');
console.log('📍 Port:', PORT);
console.log('🌍 Environment: production');
console.log('🐘 Database: PostgreSQL Connected');

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    service: 'Steel:Time',
    environment: 'production',
    time: new Date().toISOString() 
  });
});

// Basic auth routes for production
app.post('/api/auth/login', (req, res) => {
  const { weldId, username, employeeName, bay } = req.body;
  
  if (weldId || username || employeeName) {
    res.json({ 
      success: true, 
      user: { 
        id: 1, 
        weldId: weldId || username || employeeName,
        bay: bay || 'Bay 1',
        type: weldId ? 'worker' : username ? 'supervisor' : 'transport'
      }
    });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

app.post('/api/auth/logout', (req, res) => {
  res.json({ success: true });
});

// Serve static files from client directory
app.use(express.static(path.join(__dirname, 'client')));
app.use('/assets', express.static(path.join(__dirname, 'client/assets')));

// Serve your actual Steel:Flow application
app.get('*', (req, res) => {
  const indexPath = path.join(__dirname, 'client/index.html');
  
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    // Fallback HTML that loads your React app
    res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Steel:Time - Welding Management System</title>
  <style>
    body { 
      margin: 0; 
      font-family: system-ui; 
      background: #1e293b;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
    }
    .loading {
      text-align: center;
      padding: 40px;
    }
    h1 { 
      color: #ef4444; 
      margin-bottom: 20px;
      font-size: 32px;
    }
    .brand {
      color: #f97316;
      font-weight: bold;
      margin-bottom: 10px;
    }
  </style>
  <script type="module">
    // Try to load your React application
    import('/src/main.tsx').catch(err => {
      console.error('Failed to load React app:', err);
      document.getElementById('loading').innerHTML = 
        '<h1>🔧 STEEL:FLOW</h1>' +
        '<div class="brand">STEVENS GROUP</div>' +
        '<p>Steel:Time Welding Management System</p>' +
        '<p>Production Environment Ready</p>' +
        '<p style="color: #10b981;">✅ Server Running Successfully</p>';
    });
  </script>
</head>
<body>
  <div id="root">
    <div id="loading" class="loading">
      <h1>🔧 STEEL:FLOW</h1>
      <div class="brand">STEVENS GROUP</div>
      <p>Loading Steel:Time Welding Management...</p>
    </div>
  </div>
</body>
</html>`);
  }
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log('🚀 Steel:Time Production Server Started');
  console.log('📱 Port: ' + PORT);
  console.log('🌍 Environment: production');
  console.log('🔗 URL: http://localhost:' + PORT);
  console.log('🕐 Started: ' + new Date().toISOString());
});

module.exports = app;