import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function seed() {
  const user = await prisma.user.create({
    data: {
      email: "damien@example.com",
      password: "supersecret",
      name: "Damien",
      tasks: {
        create: [
          { title: "Finish report", priority: "high" },
          { title: "Clean workspace" },
        ],
      },
    },
    include: { tasks: true },
  });

  console.log("Seeded user:", user);
}

seed().finally(() => prisma.$disconnect());
