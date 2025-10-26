import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

app.get("/news", async (_req, res) => {
  await delay(400 + Math.random()*400);
  res.json([
    {
      id: "n-001",
      title: "LOCAL MENACE REPORTED",
      ts: "2025-10-20T18:22:00Z",
      body_md: "Authorities investigate a *weeping willow* made of... hotdogs.",
      image: "/img/news/hotdog_willow_thumb.png"
    }
  ]);
});

app.get("/patch-notes", async (_req, res) => {
  await delay(300);
  res.json({
    version: "0.1.0",
    date: "2025-10-25",
    notes_md: "- Added Start Menu\n- Implemented fake anti-cheat\n- Known Issue: Prototype servers offline"
  });
});

app.post("/login", async (_req, res) => {
  await delay(250);
  res.json({ token: "demo", user: { name: "Guest", avatar: "/img/avatars/t-01.png" } });
});

app.post("/queue", async (_req, res) => {
  await delay(600);
  
  // Check if we're in maintenance window (7-8 PM local time)
  const now = new Date();
  const hour = now.getHours();
  const isMaintenance = hour >= 19 && hour < 20;
  
  const errorCode = isMaintenance ? "MT-BUILD-022" : "MT-BUILD-019";
  const errorMsg = isMaintenance ? "Maintenance Extended" : "Prototype server offline";
  
  res.json([
    { status: "searching", eta: 35 },
    { status: "allocating" },
    { status: "error", code: errorCode, msg: errorMsg }
  ]);
});

app.post("/telemetry", async (_req, res) => {
  await delay(120);
  res.status(204).end();
});

const PORT = process.env.PORT || 5179;
app.listen(PORT, () => console.log(`[mt-mock-api] on http://localhost:${PORT}`));
