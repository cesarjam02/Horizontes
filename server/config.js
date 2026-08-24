import 'dotenv/config'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))
export const config = {
  port: Number(process.env.PORT || 3000),
  jwtSecret: process.env.JWT_SECRET || 'cambia-esta-clave-en-produccion',
  adminEmail: process.env.ADMIN_EMAIL || 'admin@horizontes.ec',
  adminPassword: process.env.ADMIN_PASSWORD || 'Horizonte2026!',
  dataDir: path.join(root, 'data'),
  uploadsDir: path.join(root, 'uploads'),
  allowedOrigin: process.env.FRONTEND_URL || 'http://localhost:5173',
}
