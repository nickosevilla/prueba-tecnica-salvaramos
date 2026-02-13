# Notas sobre la Prueba Técnica

Hola, aquí dejo explicadas algunas decisiones que tomé mientras hacía la prueba para que sepan el porqué de cada cosa.

## Sobre la Base de Datos (SQLite)
Elegí usar SQLite en vez de Postgres principalmente para facilitarles la revisión a ustedes.
Así pueden clonar el proyecto y correrlo al tiro sin tener que configurar credenciales o levantar un servidor de base de datos local. El archivo `dev.db` ya va incluido (o se genera solo).

## Estructura de carpetas
Separé el proyecto en dos carpetas: `server` (backend) y `client` (frontend).
Lo hice así para mantener el orden y que no se mezclaran las dependencias de React con las de Express. Creo que así es más fácil de entender dónde está cada cosa.

## Supuestos que tomé
Como la prueba no pedía login ni autenticación, tuve que asumir un par de cosas para que funcionara la parte de "asignar tareas":

1. **Usuarios:** Creé una tabla simple de `Assignees` (Responsables) y le cargué datos de prueba (Juan, Ana, etc.) usando el Seed.
2. **Asignación:** En el frontend puse un selector simple para elegir a quién asignar la tarea.
3. **Estados:** Usé los estados que pedían (pendiente, realizada, cancelada) y los manejé como texto simple para no complicar la base de datos innecesariamente.
4. **Borrar/Editar:** No agregué opción de borrar tareas ni editar títulos porque no estaba en los requerimientos funcionales, así que me ceñí a lo justo y necesario para no entregar código de más que pudiera fallar.

Cualquier duda quedo atento..