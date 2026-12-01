//always try to use index.js as first file
// to intialize a node project folder as project folder in node js.open terminal then type "npm init"
// or "npm init -y"
// change the type in package.json="module"
//"start":"node index.js" type this in script with a ,
//to install a dependency type npm i packagename or npm install packagename
// to start index.js type "npm start"
//package.json file is used to intialize a node project
//npm install --save-dev nodemon
//npm install nodemon -g , -g refers to globally
// npm i - to install every dependencies in package.json
//app.listen - to start a server in the given port
import express from "express"
const app=express()
const port=8000

app.listen(port,()=>{
    console.log("app is listening to port no: "+port)
})