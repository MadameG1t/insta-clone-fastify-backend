import { FastifyInstance } from 'fastify';

interface ITransactionService {
  posts: {
    create: any; // You can use a more specific type if you want
    getAll: any;
    getById: any;
  };
  reels: {
    // Change the type to a function that returns a Promise
    getAll: () => Promise<any>;
  };
}

declare module 'fastify' {
  interface FastifyInstance {
    transactions: ITransactionService;
  }
}