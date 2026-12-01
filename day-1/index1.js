import express from "express"
import dotenv from "dotenv"
const app=express()
dotenv.config()
app.listen(process.env.port,()=>{
    console.log("Port is listening to port no:",process.env.port)
})