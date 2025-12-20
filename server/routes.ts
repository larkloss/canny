import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertEmailSubscriberSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/subscribe", async (req, res) => {
    try {
      const result = insertEmailSubscriberSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          message: result.error.errors[0]?.message || "Invalid email address" 
        });
      }

      const existingSubscriber = await storage.getEmailSubscriber(result.data.email);
      if (existingSubscriber) {
        return res.status(400).json({ message: "This email is already subscribed" });
      }

      const subscriber = await storage.createEmailSubscriber(result.data);
      return res.status(201).json({ 
        message: "Successfully subscribed! We'll be in touch soon.",
        subscriber 
      });
    } catch (error) {
      console.error("Subscription error:", error);
      return res.status(500).json({ message: "Something went wrong. Please try again." });
    }
  });

  return httpServer;
}
