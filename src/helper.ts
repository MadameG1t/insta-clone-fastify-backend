// src/helper.ts

import { FastifyInstance } from 'fastify';
import { join } from 'path';
import AutoLoad, { AutoloadPluginOptions } from '@fastify/autoload';
import { fastifyPlugin } from 'fastify-plugin';

export type AppOptions = {
  // Option to set a custom root folder for the application.
  // This is helpful for testing.
  root?: string;
} & Partial<AutoloadPluginOptions>;

// This is the main function that builds and configures our application.
export async function build(opts: AppOptions = {}): Promise<FastifyInstance> {
  // Use fastifyPlugin to wrap the setup logic
  const fastify = fastifyPlugin(async (instance, options) => {
    // This is where we load our plugins and routes
    instance.register(AutoLoad, {
      dir: join(__dirname, 'routes'),
      options: { ...options },
    });
  });

  // Create a new Fastify instance
  const app = require('fastify')({
    logger: true,
  });

  // Register the fastify plugin
  await app.register(fastify, opts);

  return app;
}