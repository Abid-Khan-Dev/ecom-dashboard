import Product from "../models/Product.js";
import fs from 'fs'
import cloudinary from '../config/cloudinary.js'


export const getProducts = async (req, res) => {
    console.log(req.user, 'from get products');


    //create file ke liye
    // fs.writeFileSync('test.txt', 'adsfsadfsdfasdfdsafsdf')


    // read file
    // const data = fs.readFileSync('test.txt', 'utf8')
    // console.log(data);

    // add krna
    // fs.appendFileSync('test.txt', '\nnew data')

    // fs.unlinkSync('test.txt')
    // fs.mkdirSync('uploads', { recursive: true })
    // fs.writeFileSync('./uploads/test.txt', 'hello')

    // fs.rmSync('uploads', { recursive: true, force: true })

    const products = await Product.find().populate('categoryId')
    return res.status(200).json(products)
}








export const createProduct = async (req, res) => {
    const { name, price, category } = req.body;
    const file = req.file
    console.log(file);
    let imageOfCloudinary;
    if (file.path) {
        try {
            const res = await cloudinary.uploader.upload(file.path)
            console.log(res.secure_url);
            imageOfCloudinary = res.secure_url
            if (res.secure_url) {
                fs.unlinkSync(file.path)
            }
        } catch (error) {
            console.log(error);
            return res.status(500).json({ msg: 'Try again later.' })

        }
    }

    await Product.create({ name, price, categoryId: category, image: imageOfCloudinary })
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


