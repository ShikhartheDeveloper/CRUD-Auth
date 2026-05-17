import express from 'express'
import bookS from '../controllers/booksController.js'
import middles from '../middlewares/authMiddleware.js'
import checkAuth from '../middlewares/roleBasedAuth.js'
import controller from '../controllers/authControllers.js'

const bookRouter = express.Router()



bookRouter.post("/create/book",middles.protect,checkAuth("admin"),bookS.createBook)
bookRouter.get("/get/book",middles.protect,checkAuth("admin","user"),bookS.getBookByName)
bookRouter.delete("/delete/:id",bookS.deleteBookById)
bookRouter.put("/update/:id",bookS.updateBook)

export default bookRouter