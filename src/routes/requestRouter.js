import express, { request } from 'express'
import { userAuth } from '../middlewares/userAuth.js'
import Request from '../models/connectModel.js'
import User from '../models/userModel.js'


const requestRouter = express.Router()



//A sends connection to B , sender is a loggedin user and sends request to TouserId
requestRouter.post('/request/send/:status/:toUserId' , userAuth, async(req,res)=>{

  try {
    const fromUserId = req.user.id
    const {status, toUserId} = req.params

    const same = fromUserId === toUserId

    if(same){
      res.status(400).json({message : "You can't send connection request to yourself"})
    }

    const acceptedStatus = ['interested', 'ignored']

    if(!acceptedStatus.includes(status)){
      return res.status(400).json({message : 'Status is Invalid'})
    }


    const toUser = await User.findById(toUserId)
    if(!toUser){
      return res.status(404).json({message : 'User not found'})
    }


   const existingConnection = await Request.findOne({
      $or: [
        {fromUserId , toUserId},
        {fromUserId: toUserId , toUserId : fromUserId}
      ]
    })


    if(existingConnection){
      return res.status(401).json({message : 'Connection request already exist'})
    }


    const connection = await Request.create({ fromUserId, toUserId, status })

    res.status(200).json({
      message : req.user.firstName +' is '+ status +' in ' + toUser.firstName,
       data: connection, 
    })
    
  } catch (err) {
    res.status(404).json({ message : 'Error :' + err.message})
  }

})

// now sent request is reviewed
//validate the status first, and requestId should be valid as it should be present in DB
// which the user is sending belongs to ELon or not
// is the loggedin User is the appropriate user to get this requesst

//if A sends request to B as interested, B should be the loggedin User to accept or reject it
//Only interested request should go to B to accept or reject it, not ignored request

requestRouter.post('/request/review/:status/:requestId', userAuth, async(req,res)=>{

try {
  
const loggedinUser = req.user
const {status,requestId} = req.params


const allowedStatus = ['accepted', 'rejected']

if(!allowedStatus.includes(status)){
      return res.status(400).json({message : 'Status is Invalid'})
}

const connectionReq = await Request.findOne({   
  _id: requestId,        //receiverID
  toUserId : loggedinUser.id,
  status : 'interested'
   }).populate('fromUserId' , 'firstName')

if(!connectionReq){
  return res.status(404).json({message : 'Connection request is not found'})
}


connectionReq.status = status   //here we update as accept or reject it according to the status
const data = await connectionReq.save()

res.status(200).json({
  message : req.user.firstName + ' has ' + status +  fromUserId.firstName ,
  data : data
})
 
} catch (err) {
  res.status(400).json({ 'Error ' : err.message })

}})









export default requestRouter







