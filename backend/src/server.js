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
const app=express();
app.use(express.json());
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


app.listen(PORT,()=>{
     console.log(PORT);
     connectDB();
})