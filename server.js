import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(__dirname, "dist");
const port = process.env.PORT || 3000;

const app = express();

// hashed build assets — long cache, never the index
app.use(express.static(dist, { index: false, maxAge: "1y", immutable: true }));

// SPA fallback for any non-asset path
app.use((req, res) => {
  res.set("Cache-Control", "no-cache");
  res.sendFile(path.join(dist, "index.html"));
});

app.listen(port, () => console.log(`Listening on ${port}`));
