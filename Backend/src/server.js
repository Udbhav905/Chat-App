import dotenv from 'dotenv';
import express from 'express'
import path from 'path'
dotenv.config();
import authroute from '../routes/auth.route.js'
import messageroute from '../routes/message.route.js'
let PORT=process.env.PORT;
const app=express();
const __dirname=path.resolve();
app.use("/api/auth",authroute)
app.use("/api/message",messageroute)
// app.get("/",(req,res)=>{
//     res.send("Helllo")
// })

// if(process.env.NODE_ENV==='production'){
    app.use(express.static(path.join(__dirname,"../Frontend/dist")))
    app.get("*",(_,res)=>{
        res.sendFile(path.join(__dirname,"../Frontend/dist/index.html"))
    })
// }
app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
})