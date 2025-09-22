// src/modules/posts/posts.service.ts

export const postService = {
  getAll: async () => {
    // Return a dummy array of posts
    return [
      {
        id: 1,
        title: 'First Post',
        body: 'This is the body of the first post.',
      },
      {
        id: 2,
        title: 'Second Post',
        body: 'This is the body of the second post.',
      },
    ];
  },
};