import { Router, Request, Response } from "express";
import { prisma } from "../lib/prisma";

const router = Router();

// Lista de responsables para los selects del front; sin paginación porque son pocos.
router.get("/", async (_req: Request, res: Response): Promise<void> => {
  try {
    const assignees = await prisma.assignee.findMany({
      orderBy: { id: "asc" },
    });
    res.json(assignees);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Error al listar responsables" });
  }
});

export default router;
