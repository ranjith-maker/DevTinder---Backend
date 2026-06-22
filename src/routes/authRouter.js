import express from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { userAuth } from '../middlewares/userAuth.js'
import User from '../models/userModel.js'
import {validateSignupData} from '../utils/validation.js'




const authRouter = express.Router()



//sign up the user

authRouter.post('/signup' , async(req,res)=>{

  const { firstName, lastName, email,password} = req.body
  
try {

//validate data
validateSignupData(req)

//Encypt the password
const hash = await bcrypt.hash(password , 10)

//create a new instance or directly save 

const user = await User.create({
  firstName, lastName, email, 
  password : hash , 
})


const token = await user.getJWT()

res.cookie('token', token , {httpOnly : true } )



res.status(201).json({
    message : ' New user is created succeefully ',
    data : user
})

} catch (err) {
res.status(500).json({
    message :'Failed to create user',
    success: false,
    message: err.message
})}})
 


//login the user

authRouter.post('/login' , async(req,res)=>{

 try {
   const {email, password} = req.body
  if(!email || !password){
    throw new Error('Invalid Credentials')
  }

  const user = await User.findOne({email : email}).select('+password')
  if(!user){
    throw new Error('Invalid Credentials')

  }

const checkPass = await user.verifyPass(password)

  if(!checkPass){
        throw new Error('Invalid Credentials')
  }

const token = await user.getJWT()

  res.cookie('token', token , {
   
    httpOnly: true,
    secure: true,
    sameSite: "none" 

  } )

  // user.password = undefined

  res.status(200).json({
    message : "User loggedin Successfully", 
    data : user
   })


 } catch (err) {
    res.status(404).json({
    success: false,
    message: err.message
    })
 }

} )


authRouter.post('/logout' , async(req,res)=>{

  res.cookie('token', null,{
    expires : new Date(Date.now())
  } )
  res.status(200).json({
    message : 'User logged out successfully'
  })


} )






export default authRouter




