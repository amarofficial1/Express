function usercheck(req,res,next){
    if(req.role.toLowerCase()=="user")
        next()
    else
        res.status(401).json({msg:"Unauthorized Request"})
}
export default usercheck