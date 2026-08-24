# Nuevo Horizonte

Aplicación web completa para la revista científica. React sirve la interfaz y Express gestiona autenticación, reglas editoriales y archivos privados.

## Primer inicio

1. Copia `.env.example` como `.env` y cambia `JWT_SECRET` y `ADMIN_PASSWORD`.
2. Instala dependencias con `pnpm install`.
3. Ejecuta `pnpm dev`.
4. Abre `http://localhost:5173/Horizontes/`.

El comando de desarrollo inicia conjuntamente la web y la API. El acceso inicial, si no se configura `.env`, es `admin@horizontes.ec` / `Horizonte2026!`.

## Estructura

- `src/`: interfaz React, formulario editorial y panel administrador.
- `server/index.js`: entrada de la API Express.
- `server/routes/`: autenticación, configuración y manuscritos.
- `server/middleware/`: autorización JWT y validación de archivos.
- `server/data/`: base de datos JSON generada al iniciar; ignorada por Git.
- `server/uploads/`: documentos privados; ignorados por Git.

## Seguridad

La contraseña se guarda con bcrypt, el panel usa tokens JWT de ocho horas y las descargas requieren rol administrador. El servidor vuelve a comprobar extensión, tamaño y campos obligatorios; no confía solamente en React.

Para una instalación con varios administradores o mucho tráfico, el almacén JSON debe migrarse a PostgreSQL o MySQL y los archivos a almacenamiento S3 compatible.
