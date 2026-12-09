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
export { admin, map}