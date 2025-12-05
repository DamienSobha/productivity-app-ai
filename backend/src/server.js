// src/server.js
import express from "express";
import bodyParser from "body-parser";
import * as db from "./db.js";
import { PrismaClient } from "@prisma/client";


const app = express();
app.use(bodyParser.json());

// --- USER ROUTES ---
app.get("/users/:id", async (req, res) => {
  const user = await db.getUserById(parseInt(req.params.id));
  res.json(user);
});

app.post("/users", async (req, res) => {
  const { email, password, name } = req.body;
  const user = await prisma.user.create({ data: { email, password, name } });
  res.json(user);
});

// --- TASK ROUTES ---
app.get("/users/:id/tasks", async (req, res) => {
  const tasks = await db.getTasksByUser(parseInt(req.params.id));
  res.json(tasks);
});

app.post("/users/:id/tasks", async (req, res) => {
  const task = await db.createTask(parseInt(req.params.id), req.body);
  res.json(task);
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
