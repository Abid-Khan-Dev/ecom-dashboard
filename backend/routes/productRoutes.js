import express from 'express'
import Product from '../models/Product.js'
import checktoken from '../middlewares/checkToken.js'
import { createProduct, deleteProduct, getProducts, updateProduct } from '../controllers/product.controllers.js'


const router = express.Router()



router.post('/', checktoken, createProduct)

router.put('/:id', checktoken, updateProduct)

router.delete('/:id', checktoken, deleteProduct)


router.get('/', checktoken, getProducts)




export default router