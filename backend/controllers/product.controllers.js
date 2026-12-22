import Product from "../models/Product.js";

export const getProducts = async (req, res) => {
    console.log(req.user, 'from get products');

    const products = await Product.find().populate('categoryId')
    return res.status(200).json(products)
}
export const createProduct = async (req, res) => {
    const { name, price, category } = req.body
    await Product.create({ name, price, categoryId: category })
    return res.status(201).json({ msg: 'Product is created.' })
}

export const updateProduct = async (req, res) => {
    const { name, price } = req.body
    const { id } = req.params

    await Product.findByIdAndUpdate(id, { name, price })
    return res.status(200).json({ msg: 'Product is Updated.' })
}

export const deleteProduct = async (req, res) => {
    const { id } = req.params
    await Product.findByIdAndDelete(id)
    return res.status(200).json({ msg: 'Product is Deleted.' })
}


