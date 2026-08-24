import jwt from 'jsonwebtoken'
import { config } from '../config.js'

export function requireAdmin(req, res, next) {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, '')
  if (!token) return res.status(401).json({ message: 'Debes iniciar sesión.' })
  try {
    const payload = jwt.verify(token, config.jwtSecret)
    if (payload.role !== 'admin') throw new Error('Invalid role')
    req.user = payload
    next()
  } catch {
    res.status(401).json({ message: 'La sesión expiró o no es válida.' })
  }
}
