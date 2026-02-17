import express from "express"

const router=express.Router();


router.get("/send",(req,res)=>{
      res.send("send message api")
})
router.get("/receive",(req,res)=>{
      res.send("receive message api")
})

export default router;