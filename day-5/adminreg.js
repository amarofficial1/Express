import { Router } from "express";
import brcypt from "bcrypt"
const god=Router()
const admin=new Map()
god.post("/",async (req,res)=>{
try{
    const {Password,UserRole}=req.body
const newpass=await brcypt.hash(Password,12)
if(newpass)
{
 admin.set("A1",{newpass,UserRole})
 res.status(200).json({msg:"Admin Registration Completed Successfully."})   
}
else
    res.status(400).json({msg:"something went wrong in hashing :("})
}
catch{
    res.status(400).json({msg:"something went wrong :("})
    
}
})
export {god,admin}