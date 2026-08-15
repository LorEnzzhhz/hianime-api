// Vercel serverless entry — mounts the existing Hono app so the whole
// /api/v1/* surface runs as a single Vercel function (Node runtime).
import app from '../src/app.js';
import { handle } from 'hono/vercel';

export default handle(app);
