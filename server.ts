
import express from "express";
import path from "path";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

const distPath = path.join(process.cwd(), "dist");

app.use(express.static(distPath));

app.get("/{*path}", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`TechCentrica CRM running on port ${PORT}`);
});
