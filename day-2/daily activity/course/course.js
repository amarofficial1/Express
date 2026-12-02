import { Router } from "express";
const course=Router()
course.post("/",(req,res)=>{
    const {coursename,duration,coursefee}=req.body
    console.log("Course Name: "+coursename)
    console.log("Course Duration: "+duration)
    console.log("Course Fee: "+coursefee)
    res.status(201).json({mission:"Successfull"})
})
export default course