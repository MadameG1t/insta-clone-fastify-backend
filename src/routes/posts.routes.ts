// src/routes/posts.routes.ts
import { FastifyInstance } from 'fastify';
import {postService} from '../modules/posts/posts.service';

// The function that defines all your post-related routes
export default async function (fastify: FastifyInstance) {
  // Add this route to handle GET requests to /posts
  fastify.get('/posts', async (request, reply) => {
    try {
      // Logic to fetch all posts from the database
      // This is a placeholder; adjust it to your specific database setup (e.g., Prisma, Knex, etc.)
      const posts = await postService.getAll(); 

      // Send the posts back to the client
      return posts;
    } catch (error) {
      // Log the error for debugging
      console.error('Failed to fetch posts:', error);

      // Return a 500 error to the client if something goes wrong
      reply.status(500).send({ error: 'Internal Server Error' });
    }
  });

  // You would also have other routes here, like POST /posts
  fastify.post('/posts', async (request, reply) => {
    // ...
  });
}