// src/core/database.plugin.ts

import fp from 'fastify-plugin';
import Database from 'better-sqlite3';

// Create a new database instance. The string is the path to your database file.
// The `better-sqlite3` library will create the file if it doesn't exist.
const db = new Database('database.sqlite');

// This is your plugin function. It will attach the database instance to Fastify.
export default fp(async (fastify, opts) => {
  fastify.decorate('db', db);

  // Optional: add a 'close' hook to gracefully shut down the database connection
  fastify.addHook('onClose', (fastifyInstance, done) => {
    fastifyInstance.db.close();
    done();
  });
});





