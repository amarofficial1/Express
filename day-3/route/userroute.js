import { Router } from "express";
import bcrypt from "bcrypt"
import { resourceLimits } from "node:worker_threads";
const route = Router()
const user = new Map()
route.post("/", async (req, res) => {
    try {
        const { username, password, email } = req.body
        // res.status(201).send("Signup Successfull")
        if (!username || !password || !email) {
            res.status(400).json({ msg: "Enter all Input" })
        }
        try {
            const newpass = await bcrypt.hash(password, 10)
            console.log("Hash Password:" + newpass)
            if (user.get(username)) {
                res.status(400).json({ msg: "User already Exists!!" })
            }
            else {
                user.set(username, { username, newpass, email })
                res.status(201).json({ msg: "Signup Successfull" })
            }
        }
        catch { }
    }
    catch (err) {
        res.send(err)
    }
})
route.post("/login", async (req, res) => {
    const { lusername, lpassword } = req.body
    if (user.has(lusername)) {
        const result=user.get(lusername)
        const valid = await bcrypt.compare(lpassword, result.newpass)
        if(valid)
            res.status(200).json({msg:"Login Successfull"})
        else
            res.status(400).json({msg:"Incorrect Password"})


    }
    else
        res.status(400).json({ msg: "User not found" })

})
export default route