import { Router } from "express";
import bcrypt from "bcrypt"
const route = Router()
const stud=new Map()
route.post("/registerstudent", async (req, res) => {
    try{
    const { StudentName,StudentId,Email,Password}=req.body
    const result=stud.get(StudentId)
    if(result)
        res.status(400).json({msg:"Student Already Registered!."})
    else{
        const newpass= await bcrypt.hash(Password,12)
        if(newpass){
        stud.set(StudentId,{StudentName,StudentId,Email,newpass})
        res.status(201).json({msg:"Student registered successfully!"})
    }
    else
        res.status(400).json({msg:"Something went wrong while hashing password."})
    }   
    }
    catch{
        res.status(400).json({msg:"Something Went Wrong :("})
    }
})
route.post("/studentLogin",async (req,res)=>{
    try{
        const{StudentId,Password}=req.body
        const result=stud.get(StudentId)
        if(result)
        {
            const valid=await bcrypt.compare(Password,result.newpass)
            if(valid)
            {
                res.status(201).json({msg:"Login successful"})
            }
            else
                res.status(400).json({msg:"Something went wrong in comparison."})
        }
        else
            res.status(400).json({msg:"Student Doesn't Exist!"})
    }
    catch{
        res.status(400).json({msg:"Something Went Wrong :("})

    }
})
export default route
