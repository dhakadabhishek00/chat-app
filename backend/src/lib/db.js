import mongoose from "mongoose"
import { ENV } from "../lib/env.js";
export const connectDB=async()=>{
    try{
      const{MONGO_URI}=ENV;
      if(!MONGO_URI) throw new Error("MONGO_URI is not set");
       const conn=await mongoose.connect(MONGO_URI)
       console.log("mogoose connected: ",conn.connection.host);
    }
    catch(error){
       console.log("error connection DB: ",error);
       process.exit(1);  //1 means fail 0 means success
    }
}