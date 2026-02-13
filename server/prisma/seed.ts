import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const url = process.env.DATABASE_URL ?? "file:./prisma/dev.db";
const adapter = new PrismaBetterSqlite3({ url });
const prisma = new PrismaClient({ adapter });

async function main(): Promise<void> {
  await prisma.task.deleteMany();
  await prisma.assignee.deleteMany();

  // Datos de ejemplo para probar filtros y asignación.
  const juan = await prisma.assignee.create({ data: { name: "Juan" } });
  const ana = await prisma.assignee.create({ data: { name: "Ana" } });
  const pedro = await prisma.assignee.create({ data: { name: "Pedro" } });

  await prisma.task.createMany({
    data: [
      { title: "Configurar entorno de desarrollo", assigneeId: juan.id },
      { title: "Diseñar esquema de base de dato", assigneeId: ana.id },
      { title: "Crear API REST básica", assigneeId: pedro.id },
      { title: "Integrar Frontend con Backend", assigneeId: juan.id },
      { title: "Implementar autenticación de usuarios", assigneeId: ana.id },
    ],
  });

  console.log("Seed completado: 3 responsables y 5 tareas creadas.");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
