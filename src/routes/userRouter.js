import express from 'express'
import { userAuth } from '../middlewares/userAuth.js'
import Request from '../models/connectModel.js'
import User from '../models/userModel.js'


const userRouter = express.Router()

//Get all the pending connection req for the loggedin User
//the ppl who sent you the req waiting to be acceped by you

const USER_DATA = 'firstName lastName age gender skills about photourl'

userRouter.get('/user/requests/received', userAuth, async(req,res) =>{

    try {

    const loggedinUser = req.user
//check, does he even have any request from others

const  allrequests = await Request.find({
    toUserId : loggedinUser._id,
    status : 'interested', 

}).populate('fromUserId', USER_DATA )


//this is a get call now send the data to the user 
res.status(200).json({
    message :  'Data fetched Successfully', 
    data : allrequests,
    count : `You have ${allrequests.length} pending requests`,
})
    } catch (err) {
    res.status(400).json({'Error': err.message })   
    }
})

//this'll give you the matched, A's phone , A sent intersted to B, B accepted it , now A is viewing that A got a match as B accepted A. vice versa to B as well 

userRouter.get('/user/matches' , userAuth, async(req,res)=>{

try {
    
const loggedinUser = req.user

const matches = await Request.find({
  $or : [
    { fromUserId : loggedinUser._id, status : 'accepted', },
    {toUserId: loggedinUser._id , status : 'accepted'}
    ]

}).populate('fromUserId', USER_DATA )
  .populate('toUserId', USER_DATA)


const matchedUsers = matches.map(match => {
  return match.fromUserId._id.toString() === loggedinUser._id.toString()
    ? match.toUserId
    : match.fromUserId;
});


res.status(200).json({data : matchedUsers })

} catch (err) {
    
res.status(400).json({Error : err.message})

}})


//Feed API, A'll see the card of everybody whom A has not sent request as Interested 
// also not see case "whom rejected the A , forex- B ignored A then A wont see B's card in A's fedd, also matches if A is matched with C,A shouldn't see C also A shouldn't see cardof A himself
 
userRouter.get('/feed' , userAuth, async(req,res)=>{

try {

const page  = Number(req.query.page) || 1
let limit = Number(req.query.limit) || 10
    
limit = limit > 50 ? 50  : limit

const skip = (page - 1) * limit


const loggedinUser = req.user

//finding all ppl either I have sent or I have received
const conenctions = await Request.find({
 $or : [ //loggedinUser can be both
    {fromUserId : loggedinUser._id}, 
    {toUserId : loggedinUser._id } 
 ]}).select('fromUserId toUserId');


const hideUsers = new Set([])

hideUsers.add(loggedinUser)

conenctions.forEach((user)=>{
    hideUsers.add(user.fromUserId.toString())
    hideUsers.add(user.toUserId.toString())
})

const feedUsers = await User.find({

_id:{
    $nin: [...hideUsers]
}

}).skip(skip).limit(limit)

res.status(200).json({ message : 'Fetched the feed' , data: feedUsers})


} catch (err) {
    
res.status(400).json({Error : err.message})

}})




export default userRouter







