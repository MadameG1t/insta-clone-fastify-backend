// test/reels.test.ts

import { FastifyInstance } from 'fastify';
import { build } from '../src/helper'; // Import the build helper
import  reelsRoutes  from "../src/routes/reels.routes";

let app: FastifyInstance;

// Use a hook to build the application instance before each test
beforeEach(async () => {
  app = await build();
});

// Use a hook to close the application after each test
afterEach(async () => {
  await app.close();
});

describe("GET /reels/grid", () => {
  it("should return a list of reels with a 200 status code", async () => {
    // 1. Arrange: Define your mock data and decorate the app
    const mockReels = [
      {
        id: 1,
        video_url: "http://example.com/video1.mp4",
        thumbnail_url: "http://example.com/thumb1.png",
        caption: "Reel 1",
        views: 100,
      },
      {
        id: 2,
        video_url: "http://example.com/video2.mp4",
        thumbnail_url: "http://example.com/thumb2.png",
        caption: "Reel 2",
        views: 200,
      },
    ];

    // Decorate the app with the mock data, which the route will use
    app.decorate("transactions", {
          // Add a mock for the 'posts' property to satisfy the ITransactionService type
    posts: {
        create: jest.fn(),
        getAll: jest.fn(),
        getById: jest.fn(),
    },
    reels: {
        getAll: () => Promise.resolve(mockReels),
      },
    });

    // 2. Act: Inject the request
    const response = await app.inject({
      method: "GET",
      url: "/reels/grid",
    });

    // 3. Assert: Check the status code and payload
    expect(response.statusCode).toBe(200);
    expect(JSON.parse(response.payload)).toEqual(mockReels);
  });
});