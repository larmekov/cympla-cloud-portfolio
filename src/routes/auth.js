import crypto from 'node:crypto';

export default async function authRoutes(app) {
  app.post('/register', async (request, reply) => {
    const { email, password } = request.body ?? {};

    if (!email || !password) {
      return reply.code(400).send({ error: 'email_and_password_required' });
    }

    // Portfolio demo only:
    // In production use a proper password hashing function such as Argon2/bcrypt.
    const verificationToken = crypto.randomUUID();

    return reply.code(201).send({
      message: 'registration_flow_created',
      email,
      verificationTokenDemo: verificationToken
    });
  });

  app.get('/verify', async (request, reply) => {
    const { token } = request.query ?? {};
    if (!token) return reply.code(400).send({ error: 'token_required' });

    return { message: 'email_verified_demo' };
  });

  app.post('/login', async (request, reply) => {
    const { email, password } = request.body ?? {};
    if (!email || !password) {
      return reply.code(400).send({ error: 'email_and_password_required' });
    }

    // Demo identity; replace with a DB lookup in a real deployment.
    const token = app.jwt.sign({ sub: 'demo-user', email });
    return { token };
  });

  app.post('/forgot', async (request, reply) => {
    const { email } = request.body ?? {};
    if (!email) return reply.code(400).send({ error: 'email_required' });

    return {
      message: 'password_reset_requested_demo'
    };
  });

  app.post('/reset', async (request, reply) => {
    const { token, newPassword } = request.body ?? {};
    if (!token || !newPassword) {
      return reply.code(400).send({ error: 'token_and_new_password_required' });
    }

    return { message: 'password_reset_demo' };
  });
}
