import { Router } from "express";
const emp=Router()
emp.post("/",(req,res)=>{
    const{employeename,employeeid,employeedepartment}=req.body
    console.log("Employee Name:"+employeename)
    console.log("Employee ID:"+employeeid)
    console.log("Employee Department:"+employeedepartment)
    res.status(201).json({mission:"Successfull"})
})
export default emp