import express from 'express'
import { userAuth } from '../middlewares/userAuth.js'
import {validateEditProfileData} from '../utils/validation.js'
import User from '../models/userModel.js'

const profileRouter = express.Router()



//get user profile detials
profileRouter.get('/profile/view', userAuth,async(req,res)=>{

try {

  const user = req.user
 
  
  res.status(200).json({
    message : 'User Details',
    data : user
  })
} catch (err) {
  res.status(401).json({
    message : err.message 

  })
}})


//To edit the profile

profileRouter.patch('/profile/edit' , userAuth, async(req,res) =>{


try {
  if(!validateEditProfileData(req)){
  return res.status(400).json({message : 'Invalid Edit Request'})
}

const user = req.user

Object.keys(req.body).forEach((key)=>{ 
  if(validateEditProfileData(req)){
        user[key] = req.body[key]
    }})

await user.save()

res.status(200).json({
  message : 'Edited Successfully',
  data : user
})

} catch (err) {
console.log(err)

  res.status(400).json({
    message : 'Invalid Edit Request'
  })


}

} )




export default profileRouter












