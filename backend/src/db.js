// src/db.js
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// --- USER CRUD ---

export async function createUser(data) {
  return prisma.user.create({ data });
}

export async function getUserById(id) {
  return prisma.user.findUnique({ where: { id } });
}

export async function updateUser(id, data) {
  return prisma.user.update({ where: { id }, data });
}

export async function deleteUser(id) {
  return prisma.user.delete({ where: { id } });
}

// --- TASK CRUD ---

export async function createTask(userId, data) {
  return prisma.task.create({
    data: { ...data, userId },
  });
}

export async function getTasksByUser(userId) {
  return prisma.task.findMany({ where: { userId } });
}

export async function updateTask(id, data) {
  return prisma.task.update({ where: { id }, data });
}

export async function deleteTask(id) {
  return prisma.task.delete({ where: { id } });
}

// Disconnect Prisma when process exits
process.on("exit", () => {
  prisma.$disconnect();
});
