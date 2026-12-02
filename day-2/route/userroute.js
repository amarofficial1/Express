import { Router } from "express";
const route=Router()
route.get("/",(req,res)=>{
    res.send("Routing")
    
})
route.get("/hi",(req,res)=>{
    res.send(" Hi, Routing")
    
})
route.get("/hi/goback",(req,res)=>{
    res.send("Go BACK!!!!")
    
})
route.post("/signup",(req,res)=>{
    try{
        const{username,password,email}=req.body
        // res.status(201).send("Signup Successfull")
        res.status(201).json({msg:"Signup Successfull"})

    }
    catch(err){
        res.send(err)
    }
})
export default route