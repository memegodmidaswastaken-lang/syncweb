import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { proxyWebPage } from "./proxy";
import { CookieJar } from "tough-cookie";

// Store cookie jars per session (in production, use proper session storage)
const sessionCookieJars = new Map<string, CookieJar>();

export async function registerRoutes(app: Express): Promise<Server> {
  // Proxy route to fetch and rewrite web pages - support all HTTP methods
  app.all("/api/proxy", async (req, res) => {
    try {
      const targetUrl = req.query.url as string;
      
      if (!targetUrl) {
        return res.status(400).json({ error: "URL parameter is required" });
      }

      // Validate URL
      try {
        new URL(targetUrl);
      } catch {
        return res.status(400).json({ error: "Invalid URL" });
      }

      // Get or create cookie jar for this session (using default for now)
      const sessionId = 'default';
      let cookieJar = sessionCookieJars.get(sessionId);
      if (!cookieJar) {
        cookieJar = new CookieJar();
        sessionCookieJars.set(sessionId, cookieJar);
      }

      const baseUrl = `${req.protocol}://${req.get("host")}`;
      
      // Forward headers (excluding host and connection headers)
      const forwardHeaders: Record<string, string> = {};
      for (const [key, value] of Object.entries(req.headers)) {
        const lowerKey = key.toLowerCase();
        if (lowerKey !== 'host' && lowerKey !== 'connection' && 
            lowerKey !== 'cookie' && typeof value === 'string') {
          forwardHeaders[key] = value;
        }
      }

      const { content, contentType, headers } = await proxyWebPage({ 
        targetUrl, 
        baseUrl,
        method: req.method,
        headers: forwardHeaders,
        body: req.body,
        cookieJar
      });

      // Set response headers
      for (const [key, value] of Object.entries(headers)) {
        res.setHeader(key, value);
      }
      res.setHeader("Content-Type", contentType);
      
      res.send(content);
    } catch (error: any) {
      console.error("Proxy error:", error);
      res.status(500).json({ error: error.message || "Failed to fetch page" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
