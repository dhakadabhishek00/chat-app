import cloudinary from "../lib/cloudinary.js";
import Message from "../models/Message.js";
import User from  "../models/User.js"


export const getAllContacts=async(req,res)=>{
       try {
          const loggedInUserId=req.user.id;
          const filterdUser=await User.find({
            _id:{$ne:loggedInUserId}}).select("-password")
            res.status(200).json(filterdUser);
        
       } catch (error) {
          console.error("Error in get all COntats",error);
          res.status(500).json({message:"Inernal server Error"});
       }
}



export const getMessagesByUserId=async(req,res)=>{
    try {
        const myId=req.user._id;
        const {id:userToChatId}=req.params;
        const message=await Message.find({
            $or:[
              {senderId:myId,receiverId:userToChatId}, 
              {senderId:userToChatId,receiverId:myId},
            ]
        }) 
        res.status(200).json(message);

    } catch (error) {
          console.error("Error in get all COntats",error.message);
          res.status(500).json({message:"Inernal server Error"});
    }
}


export const sendMessage= async(req,res)=>{
       try {
          const {text,image}=req.body;
          
          const {id:receiverId}=req.params;
          const senderId=req.user._id;
       
          if(!text && !image){
              return res.status(400).json({message:"text or m=image is required"})
          }
          if(senderId.equals(receiverId)){
               return res.status(400).json({message:"cannot send message yourself"})
          }
          
          const reciverExist=await User.exists({_id:receiverId});
          if(!reciverExist){
            return res.status(404).json({message:"receiver not found."});
          }
        

          let imageUrl;
          try {
            if(image){
              const uploadResponse=await cloudinary.uploader.upload(image);
              imageUrl=uploadResponse.secure_url;

          }
          } 
          catch (error) {
             console.error("Cloudinary upload failed:", error);
          }
          const newMessage=new Message({
               senderId,
               receiverId,
               text,
               image:imageUrl,
          });
          await newMessage.save();
          //todo: send message in real time

          res.status(201).json(newMessage);
       } catch (error) {
        console.error("Error in send message",error);
          res.status(500).json({Message:"Inernal server Error"});
       }
}

export const getChatPartner=async(req,res)=>{
       try {
           const loggedInUserId=req.user._id;



           const message=await Message.find({
               $or:[{senderId:loggedInUserId},{receiverId:loggedInUserId}],
           });
           const chatPartenerIds=[
            ...new Set(
                message.map((msg)=>
             msg.senderId.toString()===loggedInUserId.toString()? msg.receiverId.toString():msg.senderId.toString()
            ) 
           ),
        ];
        const chatParteners=await User.find({_id:{$in:chatPartenerIds}}).select("-password")
        res.status(200).json(chatParteners);
       } catch (error) {
                 
          console.error("Error in get all COntats",error.message);
          res.status(500).json({message:"Inernal server Error"});
       }    
}