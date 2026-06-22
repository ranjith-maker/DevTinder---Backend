import mongoose, { mongo }  from "mongoose";



const connectionRequsetSchema = new mongoose.Schema({

fromUserId : {
    type : mongoose.Schema.Types.ObjectId,
    ref:'User',
    required : true,

},

toUserId : {
    type : mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required : true,
},

status :{ 
    type : String,
    required : true,
    enum :{
      values : ['interested', 'ignored', 'accepted', 'rejected'],
      message : `{VALUE} is incorrect status type `
    }
    
}

},{timestamps : true}  )

connectionRequsetSchema.index({fromUserId : 1 , toUserId : 1} , {unique: true})

export default mongoose.model('Request', connectionRequsetSchema )





