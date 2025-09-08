import { hash, compare } from 'bcrypt'
import { insertUser, selectUserByEmail } from '../models/user.js'
import { ApiError } from '../helpers/ApiError.js'

const postRegistration = async (req, res, next) => {
  try {
    if (!req.body.email || req.body.email.length === 0) {
      return next(new ApiError('invalid email for user', 400))
    }
    if (!req.body.password || req.body.password.length < 8) {
      return next(new ApiError('invalid password for user', 400))
    }
    const hashed = await hash(req.body.password, 10)
    const result = await insertUser(req.body.email, hashed)
    const u = result.rows[0]
    return res.status(201).json({ id: u.id, email: u.email })
  } catch (e) {
    return next(e)
  }
}

const postLogin = async (req, res, next) => {
  try {
    const found = await selectUserByEmail(req.body.email)
    if (found.rowCount === 0) {
      return next(new ApiError('invalid credentials', 400))
    }
    const u = found.rows[0]
    const ok = await compare(req.body.password, u.password)
    if (!ok) {
      return next(new ApiError('invalid credentials', 400))
    }
    return res.status(200).json({ id: u.id, email: u.email })
  } catch (e) {
    return next(e)
  }
}

export { postRegistration, postLogin }
