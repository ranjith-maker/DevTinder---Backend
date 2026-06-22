
import express from 'express'
import connectDB from './config/DB.js';
import dotenv from "dotenv";
dotenv.config();
import dns from 'dns'
import cors from 'cors'
import cookieParser from 'cookie-parser';
import authRouter from './routes/authRouter.js';
import profileRouter from './routes/profileRouter.js';
import requestRouter from './routes/requestRouter.js';
import userRouter from './routes/userRouter.js';


const app = express()
app.use(express.json())
app.use(cookieParser())

app.use(cors({
origin : 'https://dev-tinder-frontend-pi-two.vercel.app/',
credentials : true

}))



app.use('/' , authRouter)
app.use('/' , profileRouter )
app.use('/' , requestRouter )
app.use('/',  userRouter)




dns.setServers([
    '1.1.1.0',
    '8.8.8.8'
])


const PORT = process.env.PORT
connectDB()
.then(()=>{
  console.log('Database is Successfully connected')
  app.listen(PORT,()=>{
    console.log('Port is connected on', PORT)
    
  })      
})
.catch((err)=>{
    console.log('Failed to connect databse', err.message)
    
})










/*




 * 
 * 
 * 
 * 
 * 
 */












































