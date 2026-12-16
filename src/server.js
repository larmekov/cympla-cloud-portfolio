import Fastify from 'fastify';
import postgres from '@fastify/postgres';
import jwt from '@fastify/jwt';

import authRoutes from './routes/auth.js';
import deviceRoutes from './routes/devices.js';

const app = Fastify({ logger: true });

const databaseUrl =
  process.env.DATABASE_URL ??
  'postgres://postgres:postgres@localhost:5432/cympla_demo';

await app.register(postgres, { connectionString: databaseUrl });
await app.register(jwt, {
  secret: process.env.JWT_SECRET ?? 'development-only-secret'
});

app.get('/health', async () => ({
  status: 'ok',
  service: 'cympla-cloud-portfolio-demo'
}));

await app.register(authRoutes, { prefix: '/auth' });
await app.register(deviceRoutes, { prefix: '/devices' });

const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? '0.0.0.0';

app.listen({ port, host }).catch((err) => {
  app.log.error(err);
  process.exit(1);
});
