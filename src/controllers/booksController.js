import Book from "../model/bookSchema.js"

const createBook = async (req, res) => {
    const { bookName, authorName, price } = req.body
    if (!bookName || !authorName || !price) {
        return res.status(400).json({
            message: "Fill all the required fields"
        })
    }
    // create the book
    const newBook = await Book.create({ bookName, authorName, price })
    if (!newBook) {
        return res.status(403).json({
            message: "Problem occur while book creating..."
        })
    }
    res.status(200).json(
        { newBook }
        // {
        //     bookname : bookName,
        //     author : authorName,
        //     price : price,
        //     message : "book created successfully"
        // }
    )
}

const getBookByName = async (req, res) => {
    const { bookName } = req.query
    if (!bookName) {
        return res.status(401).json({
            message: "Enter book name to search"
        })
    }
    // find book by name 
    const book = await Book.find({
        bookName: { $regex: bookName, $options: "i" }
    })

    if (book.length === 0) {
        return res.status(404).json({
            message: "Book not found"
        })
    }
    res.status(200).json({
        book
    })
}

const deleteBookById = async (req,res) => {
    try{
        const { id } = req.params
    if(!id){
        return res.status(400).json({
            message : "Can't find id"
        })
    }

    // delete the book 
    const deletedBook = await Book.findByIdAndDelete(id)
    if(!deleteBookById){
        return res.status(404).json({
            message : "Book not found"
        })
    }
    res.status(200).json({
        message : "deleted book successfully",
        deletedBook
    })
    }catch(err){
        console.log(err)
        return res.json({
            message : "Failed to delete the book"
        })
    }
}

const updateBook = async(req,res) =>{
    try{
        const { id } = req.params
        const {bookName, authorName, price} = req.body
        if(!bookName && !authorName && !price){
            return res.status(401).json({
                message : "Update atleast one field"
            })
        }

        // now update 
        const updatedBook = await Book.findByIdAndUpdate(id,
            {bookName, authorName, price},
            {new : true}
        )

        if(!updateBook){
            return res.status(404).json({
                message : "Book not found"
            })
        }
        res.status(200).json({
            message : "Book Updated successfully",
            updateBook
        })
    }catch(err){
        console.log(err)
        return res.status(401).json({
            message : "failed to update the book "
        })
    }
}

const bookS = { createBook, getBookByName, deleteBookById, updateBook }

export default bookS
