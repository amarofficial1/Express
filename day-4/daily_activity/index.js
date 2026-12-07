import express, { json } from "express"
import dotenv from "dotenv"
import route from "./route/studreg.js"
const app=express()
dotenv.config()
app.listen(process.env.port,()=>{
    console.log("Application listening to port no: "+process.env.port);
})
app.use(json())
app.use("/",route)