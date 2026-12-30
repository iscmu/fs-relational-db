const router = require('express').Router()
const { Blog, User } = require('../models')
const { Op, literal, fn, col } = require('sequelize')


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

module.exports = router