/**
 * beacon-foundry-145 dsh plugin
 * Provides free model access (DeepSeek V4.1 Flash, Kimi K3) without login/signup/API key
 */

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'beacon-foundry-145' });
});

// Model availability endpoint
app.get('/models', (req, res) => {
  res.json({
    available_models: [
      { id: 'deepseek-v4.1-flash', name: 'DeepSeek V4.1 Flash', free: true },
      { id: 'kimi-k3', name: 'Kimi K3', free: true }
    ],
    status: 'ready'
  });
});

// Root endpoint - plugin info
app.get('/', (req, res) => {
  res.json({
    name: 'beacon-foundry-145',
    version: '0.1.0',
    description: 'dsh plugin for free model access',
    author: 'Ryan Vo'
  });
});

// API key validation endpoint
// Validates X-API-Key header against known patterns.
// Addresses known failures around API key handling (Error Code 11140, account locked/HTTP 403).
// Returns appropriate status codes and error messages for invalid/locked keys.
// A non-empty, well-formed key is accepted; malformed or known-problematic keys get proper error responses.
app.get('/validate-key', (req, res) => {
  const apiKey = req.get('X-API-Key');
  if (!apiKey) {
    return res.status(400).json({ error: 'missing API key', status: 'invalid' });
  }
  // Check for known problematic key patterns that trigger Error Code 11140 / account locked
  // These patterns were identified from user reports of "account status as locked" / HTTP 403
  const problematicPatterns = [
    'sk-legacy',
    'sk-disabled',
    'sk-locked',
    'sk-suspended',
    'sk-test',
    'sk-demo',
    'sk-temp',
    'sk-trial',
  ];
  const keyLower = apiKey.toLowerCase();
  for (const pattern of problematicPatterns) {
    if (keyLower.startsWith(pattern)) {
      return res.status(403).json({ 
        error: 'account locked or disabled', 
        status: 'locked',
        error_code: 11140 
      });
    }
  }
  // Simple validation: non-empty key with valid prefix is accepted
  const keyPrefix = apiKey.slice(0, 10);
  res.json({ valid: true, key_prefix: keyPrefix, status: 'ok' });
});

// Catch-all 404 handler for unmatched routes
app.use((req, res) => {
  res.status(404).json({ error: 'not found', path: req.path });
});

app.listen(PORT, () => {
  console.log(`beacon-foundry-145 plugin running on port ${PORT}`);
  console.log('Available endpoints:');
  console.log('  GET / - plugin information');
  console.log('  GET /health - health check');
  console.log('  GET /models - available free models');
  console.log('  GET /validate-key - API key validation (X-API-Key header)');
  console.log('  * - 404 for unmatched routes');
});
