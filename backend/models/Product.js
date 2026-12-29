import mongoose from "mongoose";


const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: Number,
    image: String,
    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'category'
    }
});

const Product = mongoose.model('product', productSchema);

export default Product;