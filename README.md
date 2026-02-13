# Prueba Técnica - Santiago Santander

Gestor de tareas simple desarrollado con el stack solicitado: React, Node/Express, Prisma y SQLite.

## Cómo correr el proyecto

El proyecto está separado en dos carpetas (`server` y `client`), así que necesitarás dos terminales abiertas.

### Paso 1: Backend (Server)

Primero, entra a la carpeta del servidor e instala las dependencias:

```bash
cd server
npm install
```

Luego, prepara la base de datos (esto crea las tablas y carga los datos de prueba):

```bash
npm run db:migrate
npm run db:seed
```

Finalmente, levanta el servidor:

```bash
npm run dev
```

Debería indicarte que está corriendo en el puerto 3000.

### Paso 2: Frontend (Client)

En una **nueva terminal**, entra a la carpeta del cliente:

```bash
cd client
npm install
npm run dev
```

Ahí te mostrará el link (usualmente http://localhost:5173) para abrir la aplicación web en tu navegador.

## Tecnologías usadas

* **Frontend:** React + Tailwind CSS (Vite)
* **Backend:** Express + TypeScript
* **Base de datos:** SQLite con Prisma ORM

## Nota importante

Si al abrir la web no te aparecen las tareas de ejemplo, asegúrate de haber ejecutado el comando `npm run db:seed` en la carpeta del servidor.   .