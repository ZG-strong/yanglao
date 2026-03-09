import express from "express";
import { createServer as createViteServer } from "vite";
import axios from "axios";
import * as cheerio from "cheerio";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API route for scraping
  app.post("/api/scrape-recipe", async (req, res) => {
    const { url } = req.body;
    if (!url) {
      return res.status(400).json({ error: "URL is required" });
    }

    try {
      const { data } = await axios.get(url);
      const $ = cheerio.load(data);

      // Improved scraping logic for Xiachufang
      const title = $("h1").text().trim();
      const image = $(".cover img").attr("src");
      
      const ingredients: string[] = [];
      // Xiachufang ingredients are typically in .ingredients li
      $(".ingredients li").each((i, el) => {
        const text = $(el).text().trim();
        if (text) ingredients.push(text);
      });

      const steps: string[] = [];
      // Xiachufang steps are typically in .steps li
      $(".steps li").each((i, el) => {
        const text = $(el).text().trim();
        if (text) steps.push(text);
      });

      res.json({ title, ingredients, steps, image });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to scrape recipe" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve static files from dist
    app.use(express.static("dist"));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
