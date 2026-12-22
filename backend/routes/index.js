import express from 'express'
import productRoutes from './productRoutes.js'
import categoryRoutes from './categoryRoutes.js'
import authRoutes from './authRoutes.js'
import userRoutes from './userRoutes.js'

const router = express.Router()

router.use('/products', productRoutes)
router.use('/categories', categoryRoutes)
router.use('/', authRoutes)
router.use('/users', userRoutes)



export default router