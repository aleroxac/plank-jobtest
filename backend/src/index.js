require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { AppDataSource } = require("./data-source");

const PORT = process.env.PORT || 3000;

async function main() {
  await AppDataSource.initialize();

  const app = express();
  app.use(cors());
  app.use(express.json());

  // Healthcheck
  app.get("/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Repositório User
  const userRepo = AppDataSource.getRepository("User");

  // Listar usuários
  app.get("/users", async (req, res) => {
    const users = await userRepo.find();
    res.json(users);
  });

  // Criar usuário
  app.post("/users", async (req, res) => {
    const { name, email } = req.body || {};
    if (!name || !email) {
      return res.status(400).json({ error: "name and email are required" });
    }
    try {
      const user = userRepo.create({ name, email });
      const saved = await userRepo.save(user);
      res.status(201).json(saved);
    } catch (err) {
      if (String(err?.message || "").includes("duplicate")) {
        return res.status(409).json({ error: "email already exists" });
      }
      res.status(500).json({ error: "internal error", details: String(err) });
    }
  });

  // Buscar por id
  app.get("/users/:id", async (req, res) => {
    const u = await userRepo.findOne({ where: { id: Number(req.params.id) } });
    if (!u) return res.status(404).json({ error: "not found" });
    res.json(u);
  });

  // Atualizar
  app.put("/users/:id", async (req, res) => {
    const id = Number(req.params.id);
    const { name, email } = req.body || {};
    const u = await userRepo.findOne({ where: { id } });
    if (!u) return res.status(404).json({ error: "not found" });
    if (name !== undefined) u.name = name;
    if (email !== undefined) u.email = email;
    try {
      const saved = await userRepo.save(u);
      res.json(saved);
    } catch (err) {
      res.status(500).json({ error: "internal error", details: String(err) });
    }
  });

  // Deletar
  app.delete("/users/:id", async (req, res) => {
    const id = Number(req.params.id);
    const u = await userRepo.findOne({ where: { id } });
    if (!u) return res.status(404).json({ error: "not found" });
    await userRepo.remove(u);
    res.status(204).end();
  });

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`API running on http://localhost:${PORT}`);
  });
}

main().catch((err) => {
  console.error("Failed to start API:", err);
  process.exit(1);
});
