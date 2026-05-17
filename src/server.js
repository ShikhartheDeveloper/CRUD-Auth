import express from 'express'
import dotenv from 'dotenv'
import connectDb from './config/dbConfig.js'
import router from './routes/authRoutes.js'
import bookRouter from './routes/booksRoutes.js'

dotenv.config()
connectDb()
const app = express()
const PORT = process.env.PORT || 9090

// body-parser
app.use(express.json())


// router
app.use("/api/auth",router)
app.use("/api",bookRouter)


app.get("/",(req,res)=>{
    res.send("Running the project")
})



app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
})