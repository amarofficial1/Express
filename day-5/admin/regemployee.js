import { Router } from "express";
import bcrypt from "bcrypt"
const admin = Router()
const map = new Map()
admin.post("/registerEmployee", async (req, res) => {
    try {
        const { EmployeeName, EmployeeId, Email, Password, UserRole } = req.body

        if (!EmployeeName || !EmployeeId || !Email || !Password || !UserRole) {
            res.status(400).json({ msg: "Enter All Inputs" })
        }
        else {
            let result = map.get(EmployeeId)
            if (result) {
                res.status(400).json({ msg: "Employee Already Exists!" })
            }
            else {
                let newpass = await bcrypt.hash(Password, 12)
                if (newpass) {
                    map.set(EmployeeId, { EmployeeName, EmployeeId, Email, newpass, UserRole })
                    res.status(201).json({ msg: "Employee Registered Successfully!" })
                }
                else
                    res.status(400).json({ msg: "Something went wrong while hashing :(" })
            }
        }
    }
    catch {
        res.status(400).json({ msg: "Something went wrong :(" })
    }
})
admin.get("/getEmployeeById/:id",(req,res)=>{
    const key=req.params.id
    const result=map.get(key)
    try{
        if(result)
            res.status(200).json({result})
        else
            res.status(400).json({msg:"Employee not Found"})
    }
catch{
    res.status(400).json({msg:"Something went wrong :("})
}
})
admin.get("/getAllEmployees",(req,res)=>{
    try{
        res.status(200).json(Object.fromEntries(map))
    }
    catch{
        res.status(400).json({msg:"Empty Data :("})
    }
})

admin.put("/updateEmployee",async (req,res)=>{
    try{
        const {EmployeeName, EmployeeId, Email, Password, UserRole}=req.body
        const result=map.get(EmployeeId)
        if(result)
        {
            const newpass=await bcrypt.hash(Password,12)
            if(newpass)
            {
            map.set(EmployeeId,{EmployeeName,EmployeeId:result.EmployeeId,Email,newpass,UserRole})
            res.status(201).json({msg:"Employee details Updated Successfully :)"})
            }
            else
                 res.status(401).json({msg:'Something went wrong while hashing :('})

        }
        else
            res.status(400).json({msg:'Employee not found.'})
    }
    catch{
        res.status(401).json({msg:'Something went wrong :('})
    }
})
admin.patch("/updateEmployeeDepartment",(req,res)=>{
    try {
        const{EmployeeId,EmployeeDepartment}=req.body
        const result=map.get(EmployeeId)
        if(result)
        {
            map.set(EmployeeId,{EmployeeName:result.EmployeeName,EmployeeId:result.EmployeeId,Email:result.Email,newpass:result.newpass,UserRole:result.UserRole,EmployeeDepartment})
            res.status(201).json({msg:"Employee Department Updated Successfully"})
        }
        else
            res.status(400).json({msg:'Employee not found.'})

    } catch (error) {
        res.status(401).json({msg:'Something went wrong :('})
        
    }
})

admin.delete("/deleteEmployee",(req,res)=>{
    try {
        const EmployeeId=req.body
        if(map.get(EmployeeId))
        {
            map.delete(EmployeeId)
            res.status(200).json({msg:"Employee Deleted Successfully"})
        }
        else
            res.status(400).json({msg:'Employee not found.'})

    } catch (error) {
        res.status(401).json({msg:'Something went wrong :('})
        
    }
})
export { admin, map}