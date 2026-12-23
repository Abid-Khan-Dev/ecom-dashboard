import mongoose from "mongoose"


const connectDb = async () => {
    await mongoose.connect(process.env.DBURI)
    console.log('Mongodb is connected', process.env.DBURI);

}


export default connectDb