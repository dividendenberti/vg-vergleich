const express = require('express');
const path = require('path');
const helmet = require('helmet');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: [
        "'self'",
        "'unsafe-inline'", // Needed for inline scripts in HTML
        "https://cdn.jsdelivr.net",
        "https://cdn.tailwindcss.com",
        "https://*.zaruba-edv.at"
      ],
      styleSrc: ["'self'", "'unsafe-inline'", "https://cdn.tailwindcss.com"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'", "https://*.zaruba-edv.at", "https://n8n-nocodb.auralesen.at"],
      frameSrc: ["'self'", "data:"],
      fontSrc: ["'self'", "data:", "https:"]
    }
  },
  crossOriginEmbedderPolicy: false
}));

// Environment variables validation
const requiredEnvVars = [
  'SUPABASE_URL',
  'SUPABASE_ANON_KEY',
  'N8N_WEBHOOK_URL',
  'N8N_MENU_URL',
  'N8N_HIST_URL',
  'N8N_AUTH_TOKEN'
];

const missingEnvVars = requiredEnvVars.filter(varName => !process.env[varName]);
if (missingEnvVars.length > 0) {
  console.error('Missing required environment variables:', missingEnvVars.join(', '));
  console.error('Please set them in your .env file or deployment configuration');
  process.exit(1);
}

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to provide config
app.get('/api/config', (req, res) => {
  res.json({
    supabaseUrl: process.env.SUPABASE_URL,
    supabaseKey: process.env.SUPABASE_ANON_KEY,
    n8nWebhookUrl: process.env.N8N_WEBHOOK_URL,
    n8nMenuUrl: process.env.N8N_MENU_URL,
    n8nHistUrl: process.env.N8N_HIST_URL,
    n8nAuthToken: process.env.N8N_AUTH_TOKEN
  });
});

// Serve login page
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

// Serve main app
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'vg2.html'));
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
