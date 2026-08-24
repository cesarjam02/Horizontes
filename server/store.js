import fs from 'node:fs'
import path from 'node:path'
import bcrypt from 'bcryptjs'
import { config } from './config.js'

const dataFile = path.join(config.dataDir, 'database.json')
const initialData = () => ({
  users: [{ id: 'admin', email: config.adminEmail.toLowerCase(), passwordHash: bcrypt.hashSync(config.adminPassword, 12), role: 'admin', createdAt: new Date().toISOString() }],
  settings: { extensions: ['pdf', 'doc', 'docx'], maxSizeMb: 10, requireAbstract: true },
  submissions: [],
})

export function initializeStore() {
  fs.mkdirSync(config.dataDir, { recursive: true })
  fs.mkdirSync(config.uploadsDir, { recursive: true })
  if (!fs.existsSync(dataFile)) fs.writeFileSync(dataFile, JSON.stringify(initialData(), null, 2))
}
export function readStore() { return JSON.parse(fs.readFileSync(dataFile, 'utf8')) }
export function writeStore(data) {
  const temporary = `${dataFile}.tmp`
  fs.writeFileSync(temporary, JSON.stringify(data, null, 2))
  fs.renameSync(temporary, dataFile)
}
