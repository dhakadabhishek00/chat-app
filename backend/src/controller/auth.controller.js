import User from "../models/User.js";
import bcrypt from "bcryptjs"
import { generateToken } from "../lib/utils.js";
import { sendWelcomeEmail } from "../emails/emailHandlers.js";
import cloudinary from "../lib/cloudinary.js";
import { ENV } from "../lib/env.js";


export const signup= async(req,res)=>{
        const {fullName,email,password}=req.body;
        // console.log(fullName,email,password);
        try{
           if(!fullName || !email || !password){
                 return res.status(400).json({message:" all field are required"});
           }
           if(password.length<6){
              return res.status(400).json({message:" password must be at least 6 character"});
           }
           const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
           if(!emailRegex.test(email)){
                return res.status(400).json({message:"invalid email format"});
           }
           const user= await User.findOne({email});
           if(user){
              return res.status(400).json({message:"email already exist"});
           }
           //hash password
           const salt=await bcrypt.genSalt(10);
           const hashedPassword=await bcrypt.hash(password,salt);

           const newUser=new User({
              fullName,
              email,
              password:hashedPassword
           })
           if(newUser){
             generateToken(newUser._id,res);
            const savedUser= await newUser.save();
              res.status(201).json({
                  _id:newUser._id,
                  fullName:newUser.fullName,
                  email:newUser.email,
                  profilePic:newUser.profilePic,

              });

              //send a welcome email


              try {
                await sendWelcomeEmail(savedUser.email,savedUser.fullName,ENV.CLIENT_URL)
              } catch (err) {
                    //
                    console.error("Failed to send welcome email:",err);

              }
           }
           else{
               return res.status(400).json({message:"invalid user data"});
           }
           
        }
        catch(err){
            console.log("error in sign up controlleer",err);
            return res.status(500).json({message:"internal server error"});
        }
};

export const login =async (req,res)=>{
      //   res.send("logout endpoint")
      const {email,password}=req.body;
      if(!email || !password){
           return res.status(400).json({message:"email and password are required"});
      }
      try {
         const user=await User.findOne({email});
         if(!user){
              return res.status(400).json({message:"invalid credentials"});
         }
         const ispasswordCorrect=await bcrypt.compare(password,user.password);
         if(!ispasswordCorrect){
              return res.status(400).json({message:"invalid credentials"});
         }
         generateToken(user._id,res);
        res.status(200).json({
          _id:user._id,
          fullName:user.fullName,
          email:user.email,
          profilePic:user.profilePic,
        });
      } catch (error) {
         console.error("Error in login contoller: ",error);
         res.status(500).json({message:"Internal server Error"});
      }
};

export const logout =async(req,res)=>{
       res.cookie("jwt", "", { maxAge: 0 });
      res.status(200).json({message:"logged out successfully"});

};

export const updateProfile=async(req,res)=>{
       //do some work
       try {
           const {profilePic}=req.body;
           if(!profilePic){
              return res.status(400).json({message:"profile pic is required"});
           }
           const userId=req.user._id;
          const uploadResponse=await cloudinary.uploader.upload(profilePic);
         const updatedUser= await User.findByIdAndUpdate(userId,{profilePic:uploadResponse.secure_url},{new:true});

         res.status(200).json(updatedUser)
       } catch (error) {
            console.error("error in auth middleware ",error);
        res.status(500).json({Message:"Internal server Error"});
       }
}