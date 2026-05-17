const checkAuth = (...allowedRoles) =>{
    return(req,res,next) =>{
        if(!allowedRoles.includes(req.user.role)){
            return res.status(400).json({
                message : "can't access, Protected Route"
            })
        }
        next()
    }
}
export default checkAuth