import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("Demo1234!", 10);

  const demoUser = await prisma.user.upsert({
    where: { email: "demo@taskflow.dev" },
    update: {},
    create: {
      name: "Demo User",
      email: "demo@taskflow.dev",
      password,
    },
  });

  await prisma.task.deleteMany({ where: { userId: demoUser.id } });

  await prisma.task.createMany({
    data: [
      {
        title: "Finaliser le README GitHub",
        description: "Ajouter badges, captures et instructions de lancement.",
        status: "IN_PROGRESS",
        priority: "HIGH",
        dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24),
        category: "Portfolio",
        completed: false,
        userId: demoUser.id,
      },
      {
        title: "Préparer le pitch projet",
        description: "Rédiger une présentation courte pour les recruteurs.",
        status: "TODO",
        priority: "MEDIUM",
        dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3),
        category: "Carrière",
        completed: false,
        userId: demoUser.id,
      },
      {
        title: "Publier TaskFlow sur GitHub",
        description: "Créer le repo public et push la v1.",
        status: "DONE",
        priority: "HIGH",
        dueDate: new Date(Date.now() - 1000 * 60 * 60 * 24),
        category: "Portfolio",
        completed: true,
        userId: demoUser.id,
      },
    ],
  });

  console.log("Seed complete. Demo account: demo@taskflow.dev / Demo1234!");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
