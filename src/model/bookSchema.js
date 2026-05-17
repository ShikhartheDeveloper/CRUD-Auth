import mongoose, { mongo } from "mongoose";

const bookSchema = new mongoose.Schema({
    bookName : {
        type : String,
        required : true,

    },
    authorName : {
        type : String,
        required : true,
    },
    price : {
        type : Number,
        required : true
    }
},{
    timestamps : true
})

const Book = mongoose.model("Book",bookSchema)

export default Book