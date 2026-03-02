import Fastify from 'fastify';
import { serializerCompiler, validatorCompiler, ZodTypeProvider } from 'fastify-type-provider-zod';
import { z } from 'zod';
import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';

const fastify = Fastify({
  logger: true,
}).withTypeProvider<ZodTypeProvider>();

fastify.setValidatorCompiler(validatorCompiler);
fastify.setSerializerCompiler(serializerCompiler);

// Register Swagger
fastify.register(swagger, {
  openapi: {
    info: {
      title: 'Agent Ops API',
      description: 'Senior-level AI Agent Management Backend',
      version: '1.0.0',
    },
    servers: [],
  },
});

fastify.register(swaggerUi, {
  routePrefix: '/docs',
});

// Health Check
fastify.get('/health', async () => {
  return { status: 'ok', timestamp: new Date().toISOString() };
});

// Mock Agent Data
const agents = [
  { id: '1', name: 'Dev-Agent-01', status: 'idle', type: 'development' },
  { id: '2', name: 'Monitor-Agent-Alpha', status: 'busy', type: 'monitoring' },
];

// List Agents API
fastify.get(
  '/agents',
  {
    schema: {
      description: 'List all registered AI Agents',
      response: {
        200: z.array(
          z.object({
            id: z.string(),
            name: z.string(),
            status: z.string(),
            type: z.string(),
          })
        ),
      },
    },
  },
  async () => {
    return agents;
  }
);

// Start Server
const start = async () => {
  try {
    const port = Number(process.env.PORT) || 3000;
    await fastify.listen({ port, host: '0.0.0.0' });
    console.log(`Server is running on http://localhost:${port}`);
    console.log(`Documentation available at http://localhost:${port}/docs`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
