// posts.test.ts

import { FastifyInstance } from 'fastify';
import { build } from '../src/helper'; // Assuming 'build' function is used to create and configure the server

let app: FastifyInstance;

// Setup a hook to build the application instance before each test
beforeEach(async () => {
    app = await build();
});

// Cleanup hook to close the application after each test
afterEach(async () => {
    await app.close();
});

it("should get all posts and return them with a 200 status code", async () => {
  // Use fastify.inject to simulate the GET request
  const response = await app.inject({
    method: 'GET',
    url: '/posts',
  });

  // Assert that the status code is 200
  expect(response.statusCode).toBe(200);

  // Assert that the response body is an array
  expect(JSON.parse(response.payload)).toBeInstanceOf(Array);
});