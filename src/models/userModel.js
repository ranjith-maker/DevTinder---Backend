import mongoose, { Types }  from "mongoose";
import validator from 'validator'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'


const userSchema = new mongoose.Schema({

firstName  :{
    type : String,
    required : true,
    index :true,
    minLength : 3,
    maxLength : 25
},
lastName : {
    type : String
},
email : {
    type : String,
    required : true,
    unique : true,
    lowercase: true,
    trim : true,
    validate(value){
        if(!validator.isEmail(value)){
            throw new Error(`Invalid email address ${value}`)
        }
    }

},
password :{
    type : String,
    required : true,
    select : false,
    validate(value){
        if(!validator.isStrongPassword(value)){
            throw new Error('Password must contain 1Caps, 1Lows,1symbol, total-8 ')
        }
    }

},
age : {
    type : Number,
    min : 18,
},
gender : {
    type : String,
    enum: {
        values :['male', 'female', 'Male', 'Female', 'others'],
        message : `{VALUE} is not the valid gender type`
    }

},
photoUrl  :{
    type : String,
    default : 'https://images.unsplash.com/photo-1517960413843-0aee8e2b3285?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZW5qb3lpbmclMjBsaWZlfGVufDB8fDB8fHww',
    validate(value){
        if(!validator.isURL(value) ){
            throw new Error(`Invalid photoURL ${value}`)
        }
    }
},

about:  {
   type : String,
   default  :"This is the default about of the user"
},

skills : {
    type : [String],
    validate(value){
        if(value.length > 10){
            throw new Error('Maximum 10 skills allowed')
        } 
        if(new Set(value).size !== value.length){
            throw new Error('Duplicate skills are not allowed')
        }
    }
}


}, {timestamps : true}  )


userSchema.methods.getJWT = async function () {
    
const user = this

const token = jwt.sign({id : this._id} ,
             process.env.JWT_SECRET, 
             {expiresIn : '1d'  })

return token

}


userSchema.methods.verifyPass = async function (passbyUser){

const user = this

const validPass = await bcrypt.compare(passbyUser, this.password )

return validPass


}






export default mongoose.model('User', userSchema)






