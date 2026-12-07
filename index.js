import { readFileSync } from 'node:fs';
import http from 'node:http';
import { ApolloServer } from '@apollo/server';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import { expressMiddleware } from '@as-integrations/express5';
import cors from 'cors';
import express from 'express';
import { prisma } from './src/prisma.js';
import Article from './src/resolvers/Article.js';
import Comment from './src/resolvers/Comment.js';
import Mutation from './src/resolvers/Mutation.js';
import Query from './src/resolvers/Query.js';
import User from './src/resolvers/User.js';
import Vote from './src/resolvers/Vote.js';

const typeDefs = readFileSync(
  new URL('./src/schemas/GraphQL/schema.graphql', import.meta.url),
  'utf8'
);

const app = express();
const httpServer = http.createServer(app);

const apolloServer = new ApolloServer({
  typeDefs,
  resolvers: {
    Query,
    Article,
    Comment,
    User,
    Vote,
    Mutation,
  },
  plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
});

await apolloServer.start();

app.use(
  '/graphql',
  cors(),
  express.json(),
  expressMiddleware(apolloServer, {
    context: async ({ req, res }) => ({ req, res, prisma }),
  })
);

const httpPort = process.env.HTTP_PORT ?? 3000;
await new Promise((resolve) => httpServer.listen({ port: httpPort }, resolve));
console.log(`HTTP server running on port ${httpPort}`);

const shutdown = async () => {
  await apolloServer.stop();
  await prisma.$disconnect();
  process.exit(0);
};
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
