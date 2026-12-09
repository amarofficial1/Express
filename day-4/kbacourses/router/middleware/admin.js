function admincheck(req,res,next){
    if(req.role.toLowerCase()=="admin")
        next()
    else
        res.status(401).json({msg:"Unauthorized Request"})
}
export default admincheck