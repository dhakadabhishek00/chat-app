import express from "express"
import { getAllContacts, getMessagesByUserId, sendMessage } from "../controller/message.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router=express.Router();




router.get("/contacts",protectRoute,getAllContacts);
// router.get("/chats",protectRoute,getChatPartner);
router.get("/:id",protectRoute,getMessagesByUserId);
router.post("/send/:id",protectRoute,sendMessage);
// router.get("/receive",(req,res)=>{
//       res.send("receive message api")
// })

export default router;