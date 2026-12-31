const router = require('express').Router()
const { Blog, User, Session } = require('../models')
const { Op, literal, fn, col } = require('sequelize')
const { tokenVerification } = require('../util/middleware')


router.get('/', async (req, res) => {
  res.status(200).end()
})

router.post('/api/reset', async (req, res) => {
  await Blog.destroy({
    truncate: true,
    cascade: true,
    restartIdentity: true
  })
  await User.destroy({
    truncate: true,
    cascade: true,
    restartIdentity: true
  })
  res.status(200).end()
})

router.get('/api/authors', async (req, res) => {

  const Blogs = await Blog.findAll({
    attributes: [
        'author', 
        [fn('count', col('id')), 'blogs'], 
        [fn('sum', col('likes')), 'likes']
    ],
    group: ["author"],
    order: literal('likes DESC')
  })
  res.json(Blogs)
})

router.delete('/api/logout', async (req, res) => {
  
  // if(!req.authorization) {
  //   return res.status(401).json({ error: 'Not logged in' })
  // }
  const auth = req.get('authorization')

  if (!auth) {
    return res.status(401).json({ error: 'Not logged in' })
  }
  const token = auth.substring(7)

  const entry = await Session.findByPk(token)

  if(!entry) {
    return res.status(401).json({ error: 'Invalid token' })
  }

  await entry.destroy()
  res.status(204).end()
})

module.exports = router