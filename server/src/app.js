import express from 'express';
import cors from 'cors';
import { createStore } from './store.js';
import { validateBug } from './validate.js';

const notFound = (res, message) => res.status(404).json({ message });

export function createApp({
  store = createStore(),
  origin = process.env.CLIENT_ORIGIN || 'http://localhost:5173',
} = {}) {
  const app = express();

  app.use(cors({ origin: [origin] })); // only our frontend
  app.use(express.json());

  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

  app.get('/api/bugs', (req, res) => {
    const { status, severity, q } = req.query;
    const term = q ? String(q).toLowerCase() : '';
    const bugs = store
      .list()
      .filter((bug) => !status || bug.status === status)
      .filter((bug) => !severity || bug.severity === severity)
      .filter((bug) => bug.title.toLowerCase().includes(term));
    res.json(bugs);
  });

  // Loads the bug once for every route that has an :id
  app.param('id', (req, res, next, id) => {
    req.bug = store.get(id);
    if (!req.bug) return notFound(res, `Bug ${id} not found`);
    next();
  });

  app.get('/api/bugs/:id', (req, res) => res.json(req.bug));

  app.post('/api/bugs', (req, res) => {
    const { errors, value } = validateBug(req.body, 'create');
    if (Object.keys(errors).length) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }
    const bug = store.create(value);
    res.status(201).location(`/api/bugs/${bug.id}`).json(bug);
  });

  const updateWith = (mode) => (req, res) => {
    const { errors, value } = validateBug(req.body, mode);
    if (Object.keys(errors).length) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }
    res.json(store.update(req.bug.id, value));
  };

  app.put('/api/bugs/:id', updateWith('replace'));
  app.patch('/api/bugs/:id', updateWith('patch'));

  app.delete('/api/bugs/:id', (req, res) => {
    store.remove(req.bug.id);
    res.status(204).end();
  });

  app.use((_req, res) => notFound(res, 'Route not found'));

  app.use((err, _req, res, _next) => {
    if (err.type === 'entity.parse.failed') {
      return res.status(400).json({ message: 'Invalid JSON body', errors: {} });
    }
    const status = err.status || 500;
    if (status >= 500) console.error(err);
    res.status(status).json({ message: status >= 500 ? 'Internal server error' : err.message });
  });

  return app;
}
