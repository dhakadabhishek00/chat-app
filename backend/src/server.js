// const express=require("express")
// 
import dotenv from "dotenv"
import express from "express";
import authroutes from "./routes/auth.route.js";
import messageroutes from "./routes/message.route.js";
dotenv.config()
const app=express();

const PORT=process.env.PORT;


app.use("/api/auth",authroutes);
app.use("/api/message",messageroutes);
app.listen(PORT,()=>{
     console.log(PORT);
})