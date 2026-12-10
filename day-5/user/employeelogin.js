import { Router } from "express";
import bcrypt from "bcrypt"
import {map} from "../admin/regemployee.js"
import jwt from "jsonwebtoken"
import {admin} from "../adminreg.js";
const user=Router()
user.post("/",async (req,res)=>{
    try{
        const{EmployeeId,Password}=req.body
        let result=map.get(EmployeeId)
        let adn=admin.get(EmployeeId)
        if(result || adn)
        {
        if(result)
        {
            
            let valid=await bcrypt.compare(Password,result.newpass)
            if(valid)
            {
                const token=jwt.sign({EmployeeId,UserRole:result.UserRole},process.env.secretkey,{expiresIn:"1h"})
                console.log("Token:"+token);
                if(token)
                {
                    res.cookie('authtoken',token,{httpOnly:true})
                    res.status(200).json({msg:"Login Successfull!"})
                }
                else
                    res.status(400).json({msg:"something went wrong while generating token :("})
            }
            else{
                res.status(400).json({msg:"Invalid Password"})
            }
        }
        else if(adn)
        {
            
            let valid=await bcrypt.compare(Password,adn.newpass)
            if(valid)
            {
                const token=jwt.sign({EmployeeId,UserRole:adn.UserRole},process.env.secretkey,{expiresIn:"1h"})
                console.log("Token:"+token);
                if(token)
                {
                    res.cookie('authtoken',token,{httpOnly:true})
                    res.status(200).json({msg:"Login Successfull!"})
                }
                else
                    res.status(400).json({msg:"something went wrong while generating token :("})
            }
            else{
                res.status(400).json({msg:"Invalid Password"})
            }
        }}
        else{
            res.status(401).json({msg:"EmployeeId not found."})
        }
        
    }
    catch{
        res.status(400).json({msg:"Something went Wrong :("})
    }
})
export default user