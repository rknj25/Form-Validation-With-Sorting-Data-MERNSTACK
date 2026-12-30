import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { dbConnect } from './config/db.js';
import addUser from './routes/userRoute.js';

dotenv.config();
const port=process.env.PORT||9999;
const app=express();
app.use(cors());
app.use(express.json())
dbConnect();
app.use('/api',addUser)


app.listen(port,()=>{
    console.log(`server started at:-${port}`);
    
})
