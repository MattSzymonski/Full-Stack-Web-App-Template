import express from 'express';
import cors from 'cors';
import path from 'path';
import helloEndpoints from './hello_endpoints';

const PORT = 3002;
const app = express();

// Allow specific connections
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5174',
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'x-access-password'],
}));

app.use(express.json());

app.use('/api', helloEndpoints);

// Serve static frontend in production
if (process.env.NODE_ENV === 'production') {
  const staticPath = path.resolve(__dirname, '../../frontend/dist');

  // 1. Serve static files
  app.use(express.static(staticPath));

  // 2. Frontend fallback (only for non-API GET requests)
  app.use((req, res, next) => {
    if (
      req.method === 'GET' &&
      !req.path.startsWith('/api') &&
      !req.path.includes('.') // skip actual static files like .js/.css
    ) {
      res.sendFile(path.join(staticPath, 'index.html'));
    } else {
      next();
    }
  });
}

// Start server
app.listen(PORT, () => {
  console.log(`Backend server started and running on http://localhost:${PORT}`);
});