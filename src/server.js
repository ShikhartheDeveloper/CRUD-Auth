import express from 'express'
import dotenv from 'dotenv'
import connectDb from './config/dbConfig.js'
import router from './routes/authRoutes.js'
import bookRouter from './routes/booksRoutes.js'
import errorHandler from './middlewares/errorHandler.js'

dotenv.config()
connectDb()
const app = express()
const PORT = process.env.PORT || 9090

// body-parser
app.use(express.json())


// router
app.use("/api/auth",router)
app.use("/api",bookRouter)

app.use(errorHandler)

app.get("/",(req,res)=>{
    res.send("Running")
})


app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
})