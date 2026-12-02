import { Router } from "express";
const book=Router()
book.post("/",(req,res)=>{
    const {booktitle,authorname,price}=req.body
    console.log("Book Title: "+booktitle)
    console.log("Author Name: "+authorname)
    console.log("Price: "+price)
    res.status(201).json({mission:"Successfull"})
})
export default book