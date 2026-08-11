const mongoose=require("mongoose")
const {Schema} = mongoose

const UserSchema= new Schema({
    timetsamp:true,
    username:{
        type:String,
        required:true,
        unique:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },password:{
        type:String,
         required:true
    },
    repositories:[{
        default:[],
        type:Schema.Types.ObjectId,
        ref:"Repository"
    }],
    followedUser:[{
        default:[],
        type:Schema.Types.ObjectId,
        ref:"User"
    }],
    starRepos:[{
        default:[],
        type:Schema.Types.ObjectId,
        ref:"Repository"
    }]
})

const User=mongoose.model("User",UserSchema)

module.export =User;