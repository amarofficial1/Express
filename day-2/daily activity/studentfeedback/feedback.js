import { Router } from "express";
const feed=Router()
feed.get("/",(req,res)=>{
    res.send("Welcome to the student's feedback page.")
})
feed.post('/addfeedback',(req,res)=>{
    const {sname,cname,message}=req.body
    console.log("Student Name:"+sname)
    console.log("Course Name:"+cname)
    console.log("Feedback Message:"+message)
    res.status(201).json({status:"feedback submitted successfully"})
})
export default feed