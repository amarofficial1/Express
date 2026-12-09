import { Router } from "express";
import {course} from "./adminroute.js"
const user=Router()
user.get("/getcoursebyname",(req,res)=>{
    const key=req.query.CourseName
    const result=course.get(key)
    try{
    if(result)
    {
        res.status(200).json({msg:result})
    }
    else
        res.status(400).json({msg:"Course Not Found"})
    }
    catch{
        res.status(400).json({msg:"Something went wrong :("})
    }
})

user.get("/getcourse/:Name",(req,res)=>{
    const key= req.params.Name
    const result= course.get(key)
    try{
    if(result)
    {
        res.status(200).json({result})
    }
    else
        res.status(400).json({msg:"Course Not Found"})
    }
    catch{
        res.status(400).json({msg:"Something went wrong :("})
    }
})
user.get("/",(req,res)=>{
    try{
        res.status(200).json(Object.fromEntries(course))
    }
    catch{
        res.status(400).json({msg:"Something Went wrong :("})
    }
})
export default user