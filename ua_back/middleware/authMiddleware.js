import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import User from '../models/user.schema.js'

dotenv.config()

export const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1]

    if (!token) {
      return res.status(401).json({
        message: "Token is missing."
      })
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    )

    const user = await User.findById(decoded._id)

    if (!user) {
      return res.status(404).json({
        message: "User not found."
      })
    }

    req.user = user

    next()

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or Expired Token."
    })
  }
}
