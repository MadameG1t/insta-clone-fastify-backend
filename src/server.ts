import Fastify from "fastify";
import postsRoutes from "./routes/posts.routes";
import reelsRoutes from "./routes/reels.routes";
import dbPlugin from './core/database/database.plugin';

const fastify = Fastify({
  logger: true,
});

// A simple health-check route
fastify.get("/", async function (request, reply) {
  return { hello: "world" };
});

// Register the database plugin
// This will add the 'db' property to your fastify instance
// and is where the Property 'post' does not exist error comes from
fastify.register(dbPlugin);

// Register the routes for posts and reels
// This will make the /posts route available
fastify.register(postsRoutes);
fastify.register(reelsRoutes);

const port = 3000;

const start = async () => {
  try {
    await fastify.listen({ port });
    console.log(`🚀 Server is now listening on http://127.0.0.1:${port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();