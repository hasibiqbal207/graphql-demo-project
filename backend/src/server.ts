import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";

import connectDB from "../config/database.config.js";
import routes from "./routes/index.js";

import swaggerDocs from "../config/swagger.config.js";
import morganMiddleware from "./middlewares/logger.middleware.js";
import { startApolloServer } from "./graphql/server.js";
import { seedSampleData } from "./utils/sampleData.js";

dotenv.config();

// Connect to the database
connectDB();

const app = express();

// Use Helmet! (with GraphQL-specific configuration)
app.use(helmet({
  contentSecurityPolicy: process.env.NODE_ENV === 'production' ? undefined : false,
  crossOriginEmbedderPolicy: false
}));

// Enable CORS
app.use(cors());

const port: number = parseInt(process.env.PORT ?? "4001", 10);

// Parse json request body
app.use(express.json());

// Morgan middleware for logging
app.use(morganMiddleware);

// API v1 routes
app.use("/api/v1", routes);

app.get("/", (req, res) => {
  res.send("Hello World! GraphQL endpoint available at /graphql");
});

// Start Apollo Server and integrate with Express
async function startServer() {
  try {
    // Seed sample data
    await seedSampleData();
    
    const { httpServer } = await startApolloServer(app, port);
    
    httpServer.listen(port, '0.0.0.0', () => {
      console.log(`🚀 Server is running on http://localhost:${port}`);
      console.log(`📊 GraphQL endpoint: http://localhost:${port}/graphql`);
      console.log(`📚 GraphQL Studio: https://studio.apollographql.com/sandbox/explorer`);
      swaggerDocs(app, port);
    });
  } catch (error) {
    console.error('Error starting server:', error);
    process.exit(1);
  }
}

startServer();
