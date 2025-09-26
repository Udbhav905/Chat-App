import express from 'express'
const route=express.Router();
route.get("/message",(req,res)=>{
    res.send("Message Ended")
})
export default route