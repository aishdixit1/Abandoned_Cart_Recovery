import express from 'express';
import webhookRoutes from './src/routes/webhookRoutes.js';

const app = express();

// Parse JSON request bodies
app.use(express.json());

// Register webhook routes under /api/webhooks
app.use('/api/webhooks', webhookRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

export default app;
