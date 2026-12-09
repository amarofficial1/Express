import express, { json } from "express"
import dotenv from "dotenv"
import route from "./kbacourses/router/route.js"
import { authenticate } from "./kbacourses/router/middleware/auth.js"
import admincheck from "./kbacourses/router/middleware/admin.js"
import { admin } from "./kbacourses/router/adminroute.js"
import user from "./kbacourses/router/courseroute.js"
const app = express()
dotenv.config()
app.listen(process.env.port,()=>{
    console.log("app is currently listening to :"+process.env.port)
})
app.use(json())
app.use("/",route)
app.use("/admin",authenticate,admincheck,admin)
app.use("/user",authenticate,user)