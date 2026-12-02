import { Router } from "express";
const product=Router()
product.get("/",(req,res)=>{
    // res.json({product_name:"Play Station",Price:"₹50,000",Quantity:1})
     const productdetails = {
    Productname: 'Play Station',
    price: "₹50,000",
    quantity: 1
  }
  res.json(productdetails)
})
export default product