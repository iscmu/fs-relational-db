const router = require('express').Router()

const { Blog, User, ReadingList } = require('../models')

const { Op, literal } = require('sequelize')

const jwt = require('jsonwebtoken')
const { SECRET } = require('../util/config')
const { tokenVerification } = require('../util/middleware')

router.post('/', async (req, res) => {
    const user = await User.findByPk(req.body.blogId) 
    const blog = await Blog.findByPk(req.body.userId) 
    if(!user || !blog) {
        return res.status(404).end()
    }

    const entry = await ReadingList.create({
        userId: req.body.userId,
        blogId: req.body.blogId,
    })

    res.status(201).json(entry)
})

router.put('/:id', tokenVerification, async (req, res) => {
    const reading = await ReadingList.findByPk(req.params.id)
    if(!reading) {
        return res.status(404).end()
    }

    reading.read = req.body.read
    await reading.save()
    res.json(reading)
})

module.exports = router