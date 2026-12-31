const router = require('express').Router()

const { Blog, User, ReadingList } = require('../models')

const { Op, literal } = require('sequelize')

const jwt = require('jsonwebtoken')
const { SECRET } = require('../util/config')
const { tokenVerification } = require('../util/middleware')

router.post('/', async (req, res, next) => {
    if(!req.body.userId || !req.body.blogId) {
        return res.status(400).end()
    }

    const user = await User.findByPk(req.body.userId) 
    const blog = await Blog.findByPk(req.body.blogId) 

    if(!user || !blog) {
        return res.status(404).end()
    }
    try {
        const entry = await ReadingList.create({
            userId: req.body.userId,
            blogId: req.body.blogId,
        })
        res.status(201).json(entry)
    } catch (error) {
        next(error)
    }
})

router.put('/:id', tokenVerification, async (req, res) => {
    const reading = await ReadingList.findByPk(req.params.id)
    if(!reading) {
        return res.status(404).end()
    }

    if(reading.userId != req.userId) {
        return res.status(401).json("not authorized")
    }

    reading.read = req.body.read
    await reading.save()
    res.status(200).json(reading)
})

module.exports = router