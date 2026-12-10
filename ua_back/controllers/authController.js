
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import crypto from 'crypto'
import User from '../models/user.schema.js'

import {
  sendWelcomeMail,
  sendPasswordResetMail
} from '../services/brevo.services.js'


export const register = async (req, res) => {
  const { name, email, password } = req.body

  try {
    if (!name || !email || !password) {
      return res.status(400).json({
        message: 'All fields are required'
      })
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase()
    })

    if (existingUser) {
      return res.status(409).json({
        message: 'User already exists'
      })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await User.create({
      name,
      email,
      password: hashedPassword
    })

    try {
      await sendWelcomeMail(user.email, user.name)
    } catch (mailError) {
      console.error('Welcome email failed:', mailError.message)
    }

    return res.status(201).json({
      message: 'User registered successfully'
    })

  } catch (error) {
    return res.status(500).json({
      message: error.message
    })
  }
}



export const login = async (req, res) => {
  const { email, password } = req.body

  try {
    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required'
      })
    }

    const user = await User.findOne({
      email: email.toLowerCase()
    })

    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password'
      })
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.status(401).json({
        message: 'Invalid email or password'
      })
    }

    const token = jwt.sign(
      { _id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    )

    return res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })

  } catch (error) {
    return res.status(500).json({
      message: error.message
    })
  }
}


export const forgotPassword = async (req, res) => {
  const { email } = req.body

  try {
    if (!email) {
      return res.status(400).json({
        message: 'Email is required'
      })
    }

    const user = await User.findOne({
      email: email.toLowerCase()
    })

    if (!user) {
      return res.status(200).json({
        message: 'If the account exists, a reset link will be sent.'
      })
    }

    const resetToken = crypto.randomBytes(32).toString('hex')

    const hashedToken = crypto
      .createHash('sha256')
      .update(resetToken)
      .digest('hex')

    user.resetPasswordToken = hashedToken
    user.resetPasswordExpires = Date.now() + 15 * 60 * 1000

    await user.save()

    const resetLink = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`

    await sendPasswordResetMail(user.email, user.name, resetLink)

    return res.status(200).json({
      message: 'If the account exists, a reset link will be sent.'
    })

  } catch (error) {
    return res.status(500).json({
      message: error.message
    })
  }
}


export const resetPassword = async (req, res) => {
  const { token } = req.params
  const { password } = req.body

  try {
    if (!password || password.length < 6) {
      return res.status(400).json({
        message: 'Password must contain at least 6 characters'
      })
    }

    const hashedToken = crypto
      .createHash('sha256')
      .update(token)
      .digest('hex')

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: new Date() }
    })

    if (!user) {
      return res.status(400).json({
        message: 'Invalid or expired reset link'
      })
    }

    user.password = await bcrypt.hash(password, 10)

    user.resetPasswordToken = null
    user.resetPasswordExpires = null

    await user.save()

    return res.status(200).json({
      message: 'Password reset successful'
    })

  } catch (error) {
    return res.status(500).json({
      message: error.message
    })
  }
}



export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select('-password -resetPasswordToken -resetPasswordExpires')

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      })
    }

    return res.status(200).json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })

  } catch (error) {
    return res.status(500).json({
      message: error.message
    })
  }
}


export const logout = (req, res) => {
  return res.status(200).json({
    message: 'Logout successful'
  })
}
