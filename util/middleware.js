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
    return  res.status(401).json({
    error: 'userId in session does not exist in users'
    })
  }

  req.userId = user.id
  
  if (user.disabled) {
      return res.status(401).json({
      error: 'user is disabled'
    })
  }

  next()
}

const errorHandler = (error, request, response, next) => {
  console.error(error.message)

  if (error.name === 'SequelizeValidationError') {
    return response.status(400).send({ error: error.message })
  } else if (error.name === 'SequelizeDatabaseError') {
    return response.status(400).send({ error: error.message })
  } else if (error.name === 'SequelizeUniqueConstraintError') {
    return response.status(400).json({
      error: 'This blog is already in your reading list',
    })
  }

  next(error)
}


module.exports = { tokenVerification, errorHandler }