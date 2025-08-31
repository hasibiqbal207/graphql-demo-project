import { ApolloServer } from '@apollo/server';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import { typeDefs } from './typeDefs.js';
import { resolvers } from './resolvers.js';
import { Application, Request, Response, json } from 'express';
import http from 'http';
import cors from 'cors';

export interface GraphQLContext {
  req: Request;
  res: Response;
}

export async function startApolloServer(
  app: Application,
  port: number
): Promise<{ server: ApolloServer<GraphQLContext>; httpServer: http.Server }> {
  // Create HTTP server
  const httpServer = http.createServer(app);

  // Create Apollo Server
  const server = new ApolloServer<GraphQLContext>({
    typeDefs,
    resolvers,
    plugins: [
      // Proper shutdown for the HTTP server
      ApolloServerPluginDrainHttpServer({ httpServer }),
    ],
    
    // Enable GraphQL Playground in development
    introspection: process.env.NODE_ENV !== 'production',
    
    // Format errors for better debugging
    formatError: (error) => {
      console.error('GraphQL Error:', error);
      
      // Don't leak internal errors in production
      if (process.env.NODE_ENV === 'production') {
        return new Error('Internal server error');
      }
      
      return error;
    }
  });

  // Start the server
  await server.start();
  
  // Create custom GraphQL endpoint handler
  app.use('/graphql', cors(), json(), async (req: Request, res: Response) => {
    try {
      const { query, variables, operationName } = req.body;
      
      if (!query) {
        return res.status(400).json({ error: 'Query is required' });
      }

      const response = await server.executeOperation(
        {
          query,
          variables,
          operationName,
        },
        {
          contextValue: {
            req,
            res,
          },
        }
      );

      if (response.body.kind === 'single') {
        res.json(response.body.singleResult);
      } else {
        res.status(400).json({ error: 'Incremental delivery not supported' });
      }
    } catch (error) {
      console.error('GraphQL execution error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });
  
  return { server, httpServer };
}
