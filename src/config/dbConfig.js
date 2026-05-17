import mongoose from "mongoose";

const connectDb = async() =>{
    try{
        const conn = await mongoose.connect(process.env.CONNECTION_STRING)
        console.log(`db connection successfully ${conn.connection.name}`)

    }catch(err){
        console.log(err)
        process.exit(1)
    }
}

export default connectDb;