import Fastify from 'fastify';

const app = Fastify({ logger: true });

app.get('/', async () => {
  return 'Hello World!';
});

app.get('/health', async () => {
  return {
    status: 'ok',
    timestamp: new Date().toISOString(),
  };
});

const start = async () => {
  await app.listen({ port: Number(process.env.PORT) || 3000, host: '0.0.0.0' });
};

start();
