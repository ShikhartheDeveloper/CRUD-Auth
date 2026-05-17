import jwt from 'jsonwebtoken'

const protect = async(req,res,next) =>{
    let token;
    const authHead = req.headers.authorization || req.headers.Authorization
    if(authHead && authHead.startsWith("Bearer ")){
        token = authHead.split(" ")[1]

        if(!token){
            return res.status(404).json({
                message : "token not found"
            })
        }
        try{
            const decode  = jwt.verify(token , process.env.JWT_SECRET)
            req.user = decode
            next()

        } catch(err){
            res.status(404).json({
                message : "Invalid token"
            })
        }
    }else {
        return res.status(401).json({
            message : "Invalid token , authorization failed"
        })
    }
}


const refreshToken = async (req,res,next) =>{
   const incomingRefreshToken = req.body.refreshToken
   if(!incomingRefreshToken){
    return res.status(404).json({
        message : "can't get refresh token, Try again"
    })
   }
   jwt.verify(incomingRefreshToken , process.env.JWT_REFRESH_SECRET,(err,decoded)=>{
    if(err){
        return res.status(400).json(
            {
                message : "something wrong here.....while comparing"
            }
        )
    }

    const newAccessToken = jwt.sign(
        {id : decoded.id, role: decoded.role},
        process.env.JWT_SECRET,
        {expiresIn : "30m"}
    )
    next()

    res.status(200).json(
        {
          token:  newAccessToken
        }
    )

   })
}

const middles = {refreshToken , protect}

export default middles



