import fs from 'node:fs'
import path from 'node:path'
import multer from 'multer'
import { randomUUID } from 'node:crypto'
import { config } from '../config.js'
import { readStore } from '../store.js'

const storage = multer.diskStorage({
  destination: (_req, _file, callback) => callback(null, config.uploadsDir),
  filename: (_req, file, callback) => callback(null, `${randomUUID()}${path.extname(file.originalname).toLowerCase()}`),
})

export const uploadManuscript = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, callback) => {
    const extension = path.extname(file.originalname).slice(1).toLowerCase()
    const { extensions } = readStore().settings
    callback(extension && extensions.includes(extension) ? null : new Error('Formato de archivo no permitido.'), true)
  },
}).single('file')

export function cleanupFile(file) {
  if (file?.path && fs.existsSync(file.path)) fs.unlinkSync(file.path)
}
