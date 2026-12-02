import { Router } from "express";
const online=Router()
online.post("/",(req,res)=>{
    const {cname,pname,quantity,address}=req.body
    console.log("Customer Name: "+cname)
    console.log("Product Name: "+pname)
    console.log("Quantity: "+quantity)
    console.log("Delivery Address: "+address)
    res.status(201).json({status:"order placed successfully"})
})
export default online