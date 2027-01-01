import 'dotenv/config';
import express from 'express';
import connectDB from './config/db.js';
import cors from 'cors';
import organizerRouter from './router/organizerRouter.js';
import eventRouter from './router/eventRouter.js'
import photoRouter from './router/photoRouter.js';
const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/organizer',organizerRouter);
app.use('/api/events',eventRouter);
app.use('/api/photos', photoRouter);

// connectDB();
const PORT = process.env.PORT;

app.get('/',(req,res)=>{
  res.send("hey");
})
connectDB().then(()=>{
app.listen(PORT, ()=>{
  console.log("server is up on :",`http://localhost:${PORT}`);
})
})