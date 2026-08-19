require("dotenv").config();

const fs = require("fs");
const path = require("path");
const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");

if (!process.env.JWT_SECRET) {
  console.error("Missing JWT_SECRET. Add it to backend/.env before starting.");
  process.exit(1);
}

const app = express();
const frontendDist = path.join(__dirname, "..", "frontend", "dist");

app.use(
  cors({
    origin: true,
    credentials: true,
  })
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "ivu-api" });
});

app.use("/api/auth", authRoutes);

if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api")) {
      return next();
    }
    res.sendFile(path.join(frontendDist, "index.html"));
  });
}

app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

app.use((err, _req, res, _next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ message: "Something went wrong on the server." });
});

const PORT = Number(process.env.PORT) || 5000;

async function start() {
  const { seedDemoUser, DEMO } = require("./models/seedDemo");
  await seedDemoUser();
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`IVU listening on http://0.0.0.0:${PORT}`);
    console.log(`Demo login: ${DEMO.email} / ${DEMO.password}`);
  });
}

start().catch((error) => {
  console.error("Failed to start API:", error);
  process.exit(1);
});
