import "dotenv/config";
import express from "express";
import cors from "cors";
import tasksRouter from "./routes/tasks";
import assigneesRouter from "./routes/assignees";

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(cors());
app.use(express.json());

app.use("/tasks", tasksRouter);
// Rutas de responsables por separado para que el front llene los selects sin acoplar a /tasks.
app.use("/assignees", assigneesRouter);

app.get("/", (_req, res) => {
  res.json({ message: "API Gestor de Tareas - GET /tasks, POST /tasks, PATCH /tasks/:id/status, GET /assignees" });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
