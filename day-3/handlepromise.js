function getname(){
 return new Promise((resolve,reject)=>{
setTimeout(()=>{
    resolve('Amar')
},5000)
 })
}

async function displayname(){
    const name= await getname()
    console.log(name)
}
displayname()