import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/tokens/search", async (req, res) => {
    try {
      const { query } = req.query;
      
      if (!query || typeof query !== 'string') {
        return res.status(400).json({ error: 'Query parameter is required' });
      }

      const tokens = await storage.searchTokens(query);
      res.json({ tokens });
    } catch (error) {
      console.error('Error searching tokens:', error);
      res.status(500).json({ error: 'Failed to search tokens' });
    }
  });

  app.get("/api/tokens/:address", async (req, res) => {
    try {
      const { address } = req.params;
      const tokenData = await storage.getTokenData(address);
      
      if (!tokenData) {
        return res.status(404).json({ error: 'Token not found' });
      }

      res.json(tokenData);
    } catch (error) {
      console.error('Error fetching token data:', error);
      res.status(500).json({ error: 'Failed to fetch token data' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
