const router = require('express').Router()

const { User, Blog } = require('../models')

const { Op } = require('sequelize')


router.post('/', async (req, res, next) => {
  try {
    const user = await User.create(req.body)
    res.json(user)
  } catch(error) {
    next(error)
    // return res.status(400).json({ error })
  }
})

router.get('/', async (req, res) => {
  const users = await User.findAll({    
    include: {
      model: Blog,
      attributes: {
        exclude: ['userId']
      }
    }  
  })  
  res.json(users)
})

router.put('/:username', async (req, res) => {
    const user = await User.findOne({
        where: {
            "username": req.params.username
        }
    })
    if (!user){
        return res.status(404).end()
    }
    user.name = req.body.name
    await user.save()
    res.json(user)
})

router.get('/:id', async (req, res) => {
  let read = {
    [Op.in]: [true, false]
  }

  if ( req.query.read ) {
    read = req.query.read === "true"
  }


  const user = await User.findByPk(req.params.id, {
    attributes: { exclude: ['createdAt', 'updatedAt', 'id'] },
    include: {
        model: Blog,
        as: 'readings',
        attributes: { exclude: ['userId','createdAt', 'updatedAt']},
        through: {
            attributes: ['read', 'id'],
            where : {read : read}
          },
        },
})

  if (user) {
    res.json(user)
  } else {
    res.status(404).end()
  }
})

module.exports = router