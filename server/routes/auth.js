import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { config } from '../config.js'
import { readStore } from '../store.js'
import { requireAdmin } from '../middleware/auth.js'

export const authRouter = Router()
authRouter.post('/login', (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase()
  const user = readStore().users.find((item) => item.email === email)
  if (!user || !bcrypt.compareSync(String(req.body.password || ''), user.passwordHash)) return res.status(401).json({ message: 'Correo o contraseña incorrectos.' })
  const token = jwt.sign({ sub: user.id, email: user.email, role: user.role }, config.jwtSecret, { expiresIn: '8h' })
  res.json({ token, user: { email: user.email, role: user.role } })
})
authRouter.get('/me', requireAdmin, (req, res) => res.json({ user: req.user }))
