import User from '../models/userModel.js'
import jwt from 'jsonwebtoken'


export const userAuth = async(req,res,next)=>{

    try {
        
const {token} = req.cookies

if(!token){
    return res.status(401).json({
    error: "Please login to continue"
});
}

const decode = jwt.verify(token, 'DEV@TINDER1947')

const {id} = decode

const user = await User.findById(id)

if(!user){
    throw new Error("User not found")

}

req.user = user

next()


} catch (err) {

res.status(404).json({
    error : err.message
})
    
}}

/*

JWT becomes invalid after 7 days.
Browser removes the cookie after 7 days. 

*/