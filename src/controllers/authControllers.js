import User from "../model/userSchema.js"
import bcrypt from "bcryptjs"
import jwt from 'jsonwebtoken'

const register = async(req,res)=>{
    const {username , password , role} = req.body
    if(!username || !password || !role){
       return res.status(400).json({
            message : "please fill all the required details"
        })
    }
    // check if user already register 
    const existUser = await User.findOne({username})
    if(existUser){
        return res.send("User already registered")
    }

    const salt = await bcrypt.genSalt(10)
    const hashPassword = await bcrypt.hash(password , salt)

    const newUser = User.create({username , password : hashPassword , role})
    if(!newUser){
        return res.status(400).json({
            message : "failed to create user"
        })
    }

    res.status(201).json({
        message : "User created successfully",
        username : username
    })

}


const login = async(req,res)=>{
    const {username , password } = req.body
    if(!username || !password){
        return res.status(401).json({
            message : "Fill all the fields"
        })
    }
    // check the user
    const user = await User.findOne({username})
    if(!user){
        return res.status(404).json({
            message : "User not found"
        })
    }

    const comparePass = await bcrypt.compare(password, user.password)
    if(!comparePass){
        return res.status(401).json({
            message : " Invalid credentials"
        })
    }

    const token = await jwt.sign(
        {id : user._id , role : user.role},
        process.env.JWT_SECRET,
        {expiresIn : "15m"}
    )

    const refreshToken = await jwt.sign({
        id : user._id , role : user.role},
        process.env.JWT_REFRESH_SECRET,
        {expiresIn : "7d"}
    )

    if(!token){
        return res.json({
            message : "lol, can't create token"
        })
    }

    res.status(200).json({
        user : user.username,
        token : token,
        refreshToken : refreshToken
    })
}




const controller = {register,login}
export default controller