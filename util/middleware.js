const jwt = require('jsonwebtoken')
const { SECRET } = require('./config')
const { Session, User } = require('../models')


const tokenVerification = async (req, res, next) => {
  const authorization = req.get('authorization')
  if (authorization && authorization.toLowerCase().startsWith('bearer ')) {
    try {
      req.decodedToken = jwt.verify(authorization.substring(7), SECRET)
    } catch{
      return res.status(401).json({ error: 'token invalid' })
    }
  }  else {
    return res.status(401).json({ error: 'token missing' })
  }

  const token = authorization.substring(7)
  const session = await Session.findByPk(token)

  if (!session) {
    return res.status(401).json({ error: 'session invalid or expired' })
  }
  const user = await User.findByPk(session.userId) 

  if (!user) {
    return response.status(401).json({
    error: 'userId in session does not exist in users'
    })
  }
  if (user.disabled) {
      return response.status(401).json({
      error: 'user is disabled'
    })
  }

  next()
}

module.exports = { tokenVerification }