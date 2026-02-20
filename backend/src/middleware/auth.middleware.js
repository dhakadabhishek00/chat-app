import jwt from "jsonwebtoken"
import User from "../models/User.js"
import { ENV } from "../lib/env.js"


export const protectRoute=async(req,res,next)=>{
         
    try {
      const token=req.cookies.jwt;
      console.log("tpken: ",token);
       if(!token){ 
        return res.status(401).json({Message:"unothorized -No token provided"});
       }
       const decoded=jwt.verify(token,ENV.jwt_SECRET);
        if(!decoded){ 
        return res.status(401).json({Message:"unothorized -No token provided"});
       }
       const user=await User.findById(decoded.userId).select("-password");// select evething but not password
       if(!user){
            return res.status(401).json({Message:"User Not find"});
       }
       req.user=user;
       next();
    } catch (error) {
        console.error("error in auth middleware ",error);
        res.status(500).json({Message:"Internal server Error"});
    }
}