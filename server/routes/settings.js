import { Router } from 'express'
import { readStore, writeStore } from '../store.js'
import { requireAdmin } from '../middleware/auth.js'

export const settingsRouter = Router()
settingsRouter.get('/', (_req, res) => res.json(readStore().settings))
settingsRouter.put('/', requireAdmin, (req, res) => {
  const extensions = [...new Set((req.body.extensions || []).map((item) => String(item).trim().toLowerCase()).filter((item) => /^[a-z0-9]{1,10}$/.test(item)))]
  const maxSizeMb = Number(req.body.maxSizeMb)
  if (!extensions.length || !Number.isFinite(maxSizeMb) || maxSizeMb < 1 || maxSizeMb > 100) return res.status(400).json({ message: 'La configuración de archivos no es válida.' })
  const data = readStore()
  data.settings = { extensions, maxSizeMb, requireAbstract: Boolean(req.body.requireAbstract) }
  writeStore(data)
  res.json(data.settings)
})
