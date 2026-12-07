import express, { json } from "express"
import dotenv from "dotenv"
import route from "./kbacourses/router/route.js"
import admin from "./kbacourses/router/adminroute.js"
import { authenticate } from "./kbacourses/router/middleware/auth.js"
const app = express()
dotenv.config()
app.listen(process.env.port,()=>{
    console.log("app is currently listening to :"+process.env.port)
})
app.use(json())
app.use("/",route)
app.use("/admin",authenticate,admin)