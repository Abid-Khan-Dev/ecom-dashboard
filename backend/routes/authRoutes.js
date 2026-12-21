import express from 'express'

import checktoken from '../middlewares/checkToken.js'
import { currentUser, login, signup } from '../controllers/auth.controllers.js'

const router = express.Router()

const mykeyPassword = 'key@1234'

router.post('/signup', signup)


router.post('/login', login)

router.get('/currentUser', checktoken, currentUser)




export default router