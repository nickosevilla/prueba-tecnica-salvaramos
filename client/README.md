# Frontend - Gestor de Tareas (Vite + React + TypeScript + Tailwind)

Cliente que consume la API del backend en `http://localhost:3000`.

## Requisitos

- Node.js 18+
- npm
- **Backend en ejecución** en `http://localhost:3000` (desde la carpeta `server`)

## Pasos para instalar y ejecutar el frontend

### 1. Entrar en la carpeta del cliente

```bash
cd client
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Arrancar el servidor de desarrollo

```bash
npm run dev
```

Se abrirá la app en **http://localhost:5173** (o el puerto que indique Vite).

### 4. Build para producción (opcional)

```bash
npm run build
npm run preview
```

---

## Resumen de comandos

| Comando        | Descripción                          |
|----------------|--------------------------------------|
| `npm install`  | Instala dependencias                 |
| `npm run dev`  | Servidor de desarrollo con HMR       |
| `npm run build`| Compila para producción en `dist/`   |
| `npm run preview` | Sirve el build localmente          |

---

## Estructura relevante

- `src/api.ts` — Servicio de llamadas al backend (tipado).
- `src/types/api.ts` — Tipos para Assignee, Task, payloads.
- `src/components/` — TaskCard, TaskFilter, CreateTaskForm.
- `src/App.tsx` — Pantalla principal: título, filtro, lista, formulario de creación.

Asegúrate de tener el backend corriendo (`npm run dev` en `server`) para que la lista y el formulario funcionen.
