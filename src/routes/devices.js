import { requireUser } from '../lib/auth.js';

export default async function deviceRoutes(app) {
  app.addHook('preHandler', requireUser);

  app.post('/claim', async (request, reply) => {
    const { claimCode } = request.body ?? {};
    if (!claimCode) {
      return reply.code(400).send({ error: 'claim_code_required' });
    }

    return reply.code(201).send({
      id: 'demo-device-001',
      claimed: true
    });
  });

  app.get('/', async () => ([
    {
      id: 'demo-device-001',
      name: 'Roof Controller',
      online: true,
      temperatureC: 21.4,
      setpointC: 22.0
    }
  ]));

  app.get('/:id', async (request) => ({
    id: request.params.id,
    online: true,
    temperatureC: 21.4,
    setpointC: 22.0,
    boost: false
  }));

  app.post('/:id/setpoint', async (request, reply) => {
    const { setpointC } = request.body ?? {};
    if (typeof setpointC !== 'number') {
      return reply.code(400).send({ error: 'numeric_setpoint_required' });
    }

    return {
      id: request.params.id,
      setpointC,
      accepted: true
    };
  });

  app.post('/:id/boost', async (request) => ({
    id: request.params.id,
    boost: Boolean(request.body?.enabled),
    accepted: true
  }));
}
