import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import multer from 'multer'
import { config } from './config.js'
import { initializeStore } from './store.js'
import { authRouter } from './routes/auth.js'
import { settingsRouter } from './routes/settings.js'
import { submissionsRouter } from './routes/submissions.js'

initializeStore()
const app = express()
app.use(helmet())
app.use(cors({ origin: config.allowedOrigin }))
app.use(express.json({ limit: '100kb' }))
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))
app.use('/api/auth', authRouter)
app.use('/api/settings', settingsRouter)
app.use('/api/submissions', submissionsRouter)
app.use((error, _req, res, _next) => {
  void _next
  if (error instanceof multer.MulterError && error.code === 'LIMIT_FILE_SIZE') return res.status(413).json({ message: 'El archivo supera el máximo absoluto de 100 MB.' })
  res.status(error.status || 400).json({ message: error.message || 'No se pudo procesar la solicitud.' })
})
app.listen(config.port, () => console.log(`API de Horizontes disponible en http://localhost:${config.port}/api`))
