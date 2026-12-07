import { Router } from "express";
import bcrypt from "bcrypt"
import jwt from 'jsonwebtoken'
const route = Router()
const user = new Map()
route.post('/signup',async (req,res)=>{
    try{
 const{ FirstName,LastName,UserName,Password,UserRole}=req.body
 if( !FirstName||!LastName||!UserName||!Password||!UserRole)
 {
    res.status(400).json({msg:"Enter all Input"})
 }
 try{
    const newpass=await bcrypt.hash(Password,12)
    console.log("Hash Password:"+newpass)
    if(user.get(UserName)){
        res.status(400).json("User Already Exists!!")
    }
    else
    {
        user.set(UserName,{FirstName,LastName,newpass,UserRole})
        res.status(200).json("User Created Successfully")
    }
 }
 catch(err){
 console.log(err)
 }
    }
    catch(err){
        console.log(err)
    }

})

route.post("/login",async (req,res)=>{
    try{
        const{UserName,Password}=req.body
        const result=user.get(UserName)
        if(!result)
        {
            res.status(401).json({msg:"User doesnt exist!!"}
            )
        }
        else
        {
            const valid= await bcrypt.compare(Password,result.newpass)
            if(valid)
            {
                const token=jwt.sign({UserName,UserRole:result.UserRole},process.env.secretkey,{expiresIn:'1h'})
                console.log("Token: "+token)
                if(token)
                {
                     res.cookie('authToken',token,{
            httpOnly:true})
                    res.status(200).json({msg:"User Loggedin Successfully"})
                }
                else
                {
                    res.status(400).json({msg:"Error in generating token"})
                }
            }
            else
            {
                res.status(400).json({msg:"Invalid Password."})
            }
        }
    }
catch(err){
    res.send("Something Went wrong!!")
}
})
export default route
//jwt = json webtoken