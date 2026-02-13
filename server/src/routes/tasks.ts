import { Router, Request, Response } from "express";
import { prisma } from "../lib/prisma";
import type { CreateTaskBody, UpdateTaskStatusBody } from "../types";
import { TaskStatus } from "../../generated/prisma/client";

const router = Router();

// Enum fijo para validar el body y evitar valores inválidos.
const VALID_STATUSES: TaskStatus[] = ["pending", "done", "cancelled"];

function isValidStatus(value: string): value is TaskStatus {
  return VALID_STATUSES.includes(value as TaskStatus);
}

/** GET /tasks?assigneeId=1 - Lista tareas, opcionalmente filtradas por assigneeId */
router.get("/", async (req: Request, res: Response): Promise<void> => {
  try {
    const assigneeIdParam = req.query.assigneeId;
    // Filtramos en el backend para no traer todas las tareas y filtrar en el cliente.
    const where =
      typeof assigneeIdParam === "string" && assigneeIdParam.length > 0
        ? { assigneeId: parseInt(assigneeIdParam, 10) }
        : {};

    if (typeof assigneeIdParam === "string" && Number.isNaN(parseInt(assigneeIdParam, 10))) {
      res.status(400).json({ error: "assigneeId debe ser un número válido" });
      return;
    }

    const tasks = await prisma.task.findMany({
      where: Object.keys(where).length > 0 ? where : undefined,
      include: { assignee: true },
      orderBy: { id: "asc" },
    });
    res.json(tasks);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Error al listar tareas" });
  }
});

/** POST /tasks - Crea una tarea con title y assigneeId, status por defecto pending */
router.post("/", async (req: Request, res: Response): Promise<void> => {
  try {
    const body = req.body as CreateTaskBody & { assigneeId?: number | string };
    const { title } = body;
    // Aceptamos number o string porque el JSON del cliente a veces manda el id como string.
    const assigneeId =
      typeof body.assigneeId === "number"
        ? body.assigneeId
        : typeof body.assigneeId === "string"
          ? parseInt(body.assigneeId, 10)
          : NaN;

    if (typeof title !== "string" || !title.trim()) {
      res.status(400).json({ error: "title es requerido y debe ser un string no vacío" });
      return;
    }
    if (Number.isNaN(assigneeId)) {
      res.status(400).json({ error: "assigneeId es requerido y debe ser un número" });
      return;
    }

    const assignee = await prisma.assignee.findUnique({ where: { id: assigneeId } });
    if (!assignee) {
      // Evitamos crear tareas con assigneeId inexistente (integridad referencial).
      res.status(404).json({ error: "Responsable no encontrado" });
      return;
    }

    const task = await prisma.task.create({
      data: { title: title.trim(), assigneeId, status: "pending" },
      include: { assignee: true },
    });
    res.status(201).json(task);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Error al crear la tarea" });
  }
});

/** PATCH /tasks/:id/status - Actualiza solo el status de una tarea */
router.patch("/:id/status", async (req: Request, res: Response): Promise<void> => {
  try {
    const idParam = req.params.id;
    const id = typeof idParam === "string" ? parseInt(idParam, 10) : NaN;
    if (Number.isNaN(id)) {
      res.status(400).json({ error: "id debe ser un número válido" });
      return;
    }

    const body = req.body as UpdateTaskStatusBody;
    const rawStatus = body.status;
    const status = typeof rawStatus === "string" ? rawStatus : undefined;

    if (status === undefined || !isValidStatus(status)) {
      res.status(400).json({
        error: "status es requerido y debe ser uno de: pending, done, cancelled",
      });
      return;
    }

    const task = await prisma.task.update({
      where: { id },
      data: { status },
      include: { assignee: true },
    });
    res.json(task);
  } catch (e) {
    // P2025 de Prisma = registro no encontrado (id inexistente).
    if (e && typeof e === "object" && "code" in e && (e as { code: string }).code === "P2025") {
      res.status(404).json({ error: "Tarea no encontrada" });
      return;
    }
    console.error(e);
    res.status(500).json({ error: "Error al actualizar el estado" });
  }
});

export default router;
