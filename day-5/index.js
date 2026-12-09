import express, { json } from "express"
import dotenv from "dotenv"
import { admin} from "./admin/regemployee.js"
import user from "./user/employeelogin.js"
import { authenticate } from "./middleware/auth.js"
import checkadmin from "./middleware/checkadmin.js"
import {god} from "./adminreg.js"
const app=express()
dotenv.config()
app.listen(process.env.port,()=>{
    console.log('app is currently listening to port no: '+process.env.port);
})
app.use(json())
app.use("/adminreg",god)
app.use("/emplogin",user)
app.use("/",authenticate,checkadmin,admin)