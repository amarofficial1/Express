import { Router } from "express";
const route= Router()
route.post("/",(req,res)=>{
    try{
    const{studentname,email,course}=req.body
    res.status(201).json({mesg:"success response"})
    console.log("Student Name="+studentname)
    console.log("Student Email="+email)
    console.log("Student Course="+course)
    }
    catch(err){
        console.log(err)
    }
})
export default route