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
admin.put("/updateCourse",(req,res)=>{
    try{
        const {CourseName,CourseID,CourseType,Description,Price}=req.body
        let result=course.get(CourseName)
        if(result)
        {
            course.set(CourseName,{CourseID,CourseType,Description,Price})
            res.status(202).json({msg:"Update Successfull!"})
        }
        else
            res.status(400).json({msg:"Course Not Found!"})
    }
    catch{
        res.status(400).json({msg:"something went wrong :("})
    }
})

admin.patch("/updateCourse1",(req,res)=>{
    try{
    const{CourseName,Price}=req.body
    let result=course.get(CourseName)
    if(result)
    {
        course.set(CourseName,{CourseID:result.CourseID,CourseType:result.CourseType,Description:result.Description,Price})
        res.status(202).json({msg:"Price updated Successfully"})
    }
    else
        res.status(400).json({msg:"Course not found."})
}
    catch{
        res.status(400).json({msg:"Something went wrong :("})
    }
})

admin.delete("/deleteCourse",(req,res)=>{
    try{
    const CourseName=req.body
    if(course.get(CourseName))
    {
        course.delete(CourseName)
        res.status(202).json({msg:"Course Deleted Successfully"})
    }
    else
        res.status(400).json({msg:"Course not found."})
}
catch{
        res.status(400).json({msg:"Something went wrong :("})

}
})
export {admin,course}