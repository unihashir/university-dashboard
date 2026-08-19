import { createRequire } from "module";
import path from "path";
import { fileURLToPath } from "url";

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const backendRoot = path.resolve(__dirname, "../backend");

/**
 * Serves /api from the Express auth app inside Vite.
 * The browser preview only reaches the frontend port, so the API
 * must live on the same origin as the React app.
 */
export default function ivuApiPlugin() {
  return {
    name: "ivu-api",
    configureServer(server) {
      require(path.join(backendRoot, "node_modules", "dotenv")).config({
        path: path.join(backendRoot, ".env"),
      });

      const express = require(path.join(backendRoot, "node_modules", "express"));
      const authRoutes = require(path.join(backendRoot, "routes", "authRoutes"));
      const { seedDemoUser } = require(path.join(backendRoot, "models", "seedDemo"));
      seedDemoUser().catch((error) => {
        console.error("Could not seed demo student:", error);
      });

      const api = express();
      api.use(express.json());
      api.get("/api/health", (_req, res) => {
        res.json({ ok: true, service: "ivu-api" });
      });
      api.use("/api/auth", authRoutes);
      api.use("/api", (_req, res) => {
        res.status(404).json({ message: "Route not found." });
      });

      server.middlewares.use((req, res, next) => {
        if (!req.url || !req.url.startsWith("/api")) {
          return next();
        }
        return api(req, res, next);
      });
    },
  };
}
