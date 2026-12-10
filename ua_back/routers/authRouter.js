
import express from 'express'

import {
  register,
  login,
  forgotPassword,
  resetPassword,
  getProfile,
  logout
} from '../controllers/authController.js'

import { authMiddleware } from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/register', register)

router.post('/login', login)

router.post('/forgot-password', forgotPassword)

router.post('/reset-password/:token', resetPassword)

router.get('/verify-token', authMiddleware, getProfile)

router.get('/profile', authMiddleware, getProfile)

router.post('/logout', authMiddleware, logout)

export default router
