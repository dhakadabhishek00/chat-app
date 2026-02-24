// const express=require("express")
// 

import express from "express";
import authroutes from "./routes/auth.route.js";
import path from "path"
import messageroutes from "./routes/message.route.js";
import cors from "cors";
import {connectDB} from './lib/db.js'
import { ENV } from "./lib/env.js";
import cookieParser from "cookie-parser"
import { app,server } from "./lib/socket.js";

app.use(express.json({limit:"10mb"}));
app.use(express.urlencoded({ extended: true }));
const __dirname=path.resolve();
const PORT=ENV.PORT;
app.use(cookieParser());
app.use(cors({origin:ENV.CLIENT_URL,credentials:true}))
app.use("/api/auth",authroutes);
app.use("/api/message",messageroutes);


if(ENV.NODE_ENV==="production"){
         app.use(express.static(path.join(__dirname,"../frontend/dist")));
         app.get("*",(_,res)=>{
             res.sendFile(path.join(__dirname,"../frontend","dist","index.html"));
         }) 
}


server.listen(PORT,()=>{
     console.log(PORT);
     connectDB();
})