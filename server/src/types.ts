import type { TaskStatus } from "../generated/prisma/client";

export type CreateTaskBody = {
  title: string;
  assigneeId: number;
};

export type UpdateTaskStatusBody = {
  status: TaskStatus;
};

export type TaskStatusValue = TaskStatus;
