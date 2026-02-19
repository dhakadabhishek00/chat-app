import jwt from "jsonwebtoken"

import { ENV } from "../lib/env.js";
export const generateToken=(userId,res)=>{
       const {jwt_SECRET,NODE_ENV}=ENV;
       const token=jwt.sign({userId},
        jwt_SECRET,{expiresIn:"7d"});

      res.cookie("jwt",token,{
         maxAge:7*24*60*60*1000,
         httpOnly:true,
         sameSite:"strict", //CSRF attacks 
         secure:NODE_ENV==="development"?false:true,
      });
      return token;
};
