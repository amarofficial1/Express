import { Router } from "express";
const admin=Router()
const course=new Map()

admin.post("/addcourse",(req,res)=>{
    try{
    const{CourseName,CourseID,CourseType,Description,Price}=req.body
    const result=course.get(CourseName)
    if(result)
    {
        res.status(400).json({msg:"Course Already Exists!!"})
    }
    else{
        course.set(CourseName,{CourseID,CourseType,Description,Price})
        res.status(201).json({msg:"Course Added Successfully"})
    }
    }
    catch(err){
        res.send("Something went wrong")
    }
})
export default admin