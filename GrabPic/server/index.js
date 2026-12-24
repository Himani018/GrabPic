const express = require ('express');
const mongoose = require('mongoose')
const connectDB= require("./config/db")
const dotenv = require('dotenv')
const app = express();
dotenv.config();
connectDB();
const port = process.env.PORT;

app.get('/',(req,res)=>{
  res.send("hey");
})

app.listen(PORT, ()=>{
  console.log("server is up");
})