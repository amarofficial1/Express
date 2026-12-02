import express, { json } from "express"
import dotenv from "dotenv"
import route from "./student/studreg.js"
import emp from "./employee/employee.js"
import course from "./course/course.js"
import book from "./book/book.js"
import online from "./online/order.js"
import product from "./product/product.js"
import feed from "./studentfeedback/feedback.js"
const app=express()
dotenv.config()
app.listen(process.env.port,()=>{
    console.log("App running on port: "+process.env.port)
})
app.use(json())
app.use("/register",route)
app.use("/employee",emp)
app.use("/course",course)
app.use("/book",book)
app.use("/order",online)
app.use("/product",product)
app.use("/feedback",feed)