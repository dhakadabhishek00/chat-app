// const express=require("express")
// 
import dotenv from "dotenv"
import express from "express";
import authroutes from "./routes/auth.route.js";
import path from "path"
import messageroutes from "./routes/message.route.js";
dotenv.config()
const app=express();
const __dirname=path.resolve();
const PORT=process.env.PORT;


app.use("/api/auth",authroutes);
app.use("/api/message",messageroutes);


if(process.env.NODE_ENV==="production"){
         app.use(express.static(path.join(__dirname,"../frontend/dist")));
         app.get("*",(_,res)=>{
             res.sendFile(path.join(__dirname,"../frontend","dist","index.html"));
         }) 
}


app.listen(PORT,()=>{
     console.log(PORT);
})