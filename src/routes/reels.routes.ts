// src/routes/reels.routes.ts
import { FastifyInstance } from 'fastify';

// Use a default export instead of a named one
export default async function (fastify: FastifyInstance) {
  fastify.get('/reels/grid', async (request, reply) => {
    const reels = await fastify.transactions.reels.getAll();
    return reply.status(200).send(reels);
  });
};