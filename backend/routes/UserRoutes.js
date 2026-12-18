import express from "express"
import checktoken from "../middlewares/checkToken.js"
import User from "../models/User.js"
import isAdmin from "../middlewares/isAdmin.js"
const router = express.Router()



router.post('/users', checktoken, async (req, res) => {
    const { name, email, password } = req.body
    await User.create({ name, email, password })
    return res.status(201).json({ msg: 'User is created.' })
})

router.post('/updateUser', checktoken, async (req, res) => {
    const { name, email, password, _id } = req.body
    await User.findByIdAndUpdate(_id, { name, email, password })
    return res.status(200).json({ msg: 'User is Updated.' })
})
// dsfsdfd
router.post('/deleteUser', checktoken, async (req, res) => {
    const { id } = req.body
    await User.findByIdAndDelete(id)
    return res.status(200).json({ msg: 'User is Deleted.' })
})


router.get('/users', checktoken, isAdmin, async (req, res) => {
    try {
        const users = await User.find()
        return res.status(200).json(users)

    } catch (error) {
        return res.status(500).json({ msg: 'try again later.' })
    }

})








export default router