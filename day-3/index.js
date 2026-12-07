import express, { json } from "express"
import dotenv from "dotenv"
import route from "./route/userroute.js"
const app = express()
dotenv.config()
app.use(json())
app.listen(process.env.port,()=>{
    console.log("app is currently listening to :"+process.env.port)
})
app.use('/user',route)
