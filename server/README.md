# Backend - Prueba técnica (Node + TypeScript + Express + Prisma + SQLite)

## Requisitos

- Node.js 18+
- npm

## Comandos para iniciar la base de datos y el servidor

### 1. Instalar dependencias (si aún no lo hiciste)

```bash
cd server
npm install
```

### 2. Crear la base de datos y aplicar el schema (SQLite: `prisma/dev.db`)

```bash
npm run db:generate
npm run db:migrate
```

Cuando pida nombre de la migración, puedes usar por ejemplo: `init`. (En Prisma 7, `db:migrate` no ejecuta `generate` automáticamente, por eso se ejecuta antes.)

### 3. Ejecutar el seed (3 assignees: Juan, Ana, Pedro + 5 tareas)

```bash
npm run db:seed
```

### 4. Iniciar el servidor

**Desarrollo** (recarga con nodemon):

```bash
npm run dev
```

**Producción** (compilar y ejecutar):

```bash
npm run build
npm start
```

El servidor queda en **http://localhost:3000** (o el `PORT` que definas en `.env`).

---

## Resumen de comandos

| Comando | Descripción |
|--------|-------------|
| `npm run dev` | Servidor en modo desarrollo (nodemon + ts-node) |
| `npm run build` | Compila TypeScript a `dist/` |
| `npm start` | Ejecuta el servidor compilado |
| `npm run db:generate` | Regenera el cliente Prisma |
| `npm run db:migrate` | Crea/aplica migraciones (crea la DB si no existe) |
| `npm run db:seed` | Ejecuta el seed (assignees + tareas) |
| `npm run db:studio` | Abre Prisma Studio para ver/editar datos |

---

## API REST

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/tasks` | Lista todas las tareas (incluye assignee). Query opcional: `?assigneeId=X` |
| POST | `/tasks` | Crea tarea. Body: `{ "title": string, "assigneeId": number }`. Status por defecto: `pending` |
| PATCH | `/tasks/:id/status` | Actualiza estado. Body: `{ "status": "pending" \| "done" \| "cancelled" }` |
| GET | `/assignees` | Lista assignees (para llenar el select del frontend) |

CORS está habilitado para que el frontend pueda consumir la API.

---

## Probar endpoints

Puedes usar el archivo **`request.http`** en la raíz de `server` con la extensión "REST Client" de VS Code/Cursor, o cualquier cliente HTTP (Postman, curl, etc.).
