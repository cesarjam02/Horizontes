import fs from 'node:fs'
import path from 'node:path'
import { randomUUID } from 'node:crypto'
import { Router } from 'express'
import { config } from '../config.js'
import { requireAdmin } from '../middleware/auth.js'
import { cleanupFile, uploadManuscript } from '../middleware/upload.js'
import { readStore, writeStore } from '../store.js'

export const submissionsRouter = Router()
submissionsRouter.post('/', (req, res, next) => uploadManuscript(req, res, (error) => error ? next(error) : next()), (req, res) => {
  const { title, author, email, area, abstract = '' } = req.body
  const settings = readStore().settings
  if (!title || !author || !email || !area || (settings.requireAbstract && !abstract)) { cleanupFile(req.file); return res.status(400).json({ message: 'Completa todos los campos obligatorios.' }) }
  if (!req.file) return res.status(400).json({ message: 'Selecciona un archivo.' })
  if (req.file.size > settings.maxSizeMb * 1024 * 1024) { cleanupFile(req.file); return res.status(400).json({ message: `El archivo supera el límite de ${settings.maxSizeMb} MB.` }) }
  const submission = { id: randomUUID(), title, author, email, area, abstract, fileName: req.file.originalname, storedName: req.file.filename, fileSize: req.file.size, status: 'pending', submittedAt: new Date().toISOString() }
  const data = readStore(); data.submissions.unshift(submission); writeStore(data)
  res.status(201).json({ id: submission.id, status: submission.status, message: 'Manuscrito recibido.' })
})
submissionsRouter.use(requireAdmin)
submissionsRouter.get('/', (_req, res) => res.json(readStore().submissions.map((entry) => {
  const item = { ...entry }
  delete item.storedName
  return item
})))
submissionsRouter.patch('/:id/status', (req, res) => {
  if (!['pending', 'approved', 'rejected'].includes(req.body.status)) return res.status(400).json({ message: 'Estado no válido.' })
  const data = readStore(); const item = data.submissions.find((entry) => entry.id === req.params.id)
  if (!item) return res.status(404).json({ message: 'Manuscrito no encontrado.' })
  item.status = req.body.status; item.reviewedAt = new Date().toISOString(); writeStore(data); res.json(item)
})
submissionsRouter.get('/:id/file', (req, res) => {
  const item = readStore().submissions.find((entry) => entry.id === req.params.id)
  if (!item) return res.status(404).json({ message: 'Manuscrito no encontrado.' })
  const filePath = path.join(config.uploadsDir, item.storedName)
  if (!fs.existsSync(filePath)) return res.status(404).json({ message: 'El archivo ya no existe.' })
  res.download(filePath, item.fileName)
})
submissionsRouter.delete('/:id', (req, res) => {
  const data = readStore(); const index = data.submissions.findIndex((entry) => entry.id === req.params.id)
  if (index < 0) return res.status(404).json({ message: 'Manuscrito no encontrado.' })
  const [item] = data.submissions.splice(index, 1); cleanupFile({ path: path.join(config.uploadsDir, item.storedName) }); writeStore(data); res.status(204).end()
})
