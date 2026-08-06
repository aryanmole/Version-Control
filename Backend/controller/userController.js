const jwt = require("jsonwebtoken")
const bcrypt= require("bcrypt")
const {MongoClient} = require("mongodb")
const dotenv = require("dotenv")

dotenv.config()
const uri=process.env.MONGODB_URI

let client; 

async function connectClient() {
    if (!client) {
        client = new MongoClient(uri);
        await client.connect();
    }
    return client;
}

async function signin(req,res){

     const {username,password,email} = req.body;
     try{
          await connectClient();
          const db=client.db("githubClone")
          const usersCollection = db.collection("users")

          const user = await usersCollection.findOne({username})
          if(user){
               return res.status(400).json({message:"user already exist"})
          }
          
          const salt=await bcrypt.genSalt(10);
          const hashedPassword = await bcrypt.hash(password,salt)

          const newUser = {
               username,
               password:hashedPassword,
               email,
               repositories:[],
               followedUsers:[],
               starRepos:[]
          }

          const result=await usersCollection.insertOne(newUser)
          
          const token= jwt.sign({id:result.insertedId},process.env.JWT_SECRET_KEY,{expiresIn:"1h"})

          res.json({token})

     }catch(err){
          console.log("Error = ",err.message)
          res.status(500).send("Server error")
     }
}

async function login(req,res){
     const {email,password} = req.body
     try{
          await connectClient();
          const db=client.db("githubClone")
          const usersCollection = db.collection("users")
           const user = await usersCollection.findOne({email})
          if(!user){
               return res.status(400).json({message:"invalid credentials"})
          }

          const isMatch = await bcrypt.compare(password,user.password)

          if(!isMatch){
              return res.status(400).json({message:"invalid credentials"})
          }
           
          const token=jwt.sign({id:user._id},process.env.JWT_SECRET_KEY,{expiresIn:"1h"})
          
          res.json({token,userId:user._id})
     }catch(err){
          console.log("Error in login=",err.message)
          res.status(500).json({message:"Server error"})
     }
}


const getAllUsers=(req,res)=>{
    res.send("All users fetched")
}




const getProfile=(req,res)=>{
     res.send("users getProfile")
}

const updateProfile=(req,res)=>{
     res.send("users updateProfile")
}

const deleteProfile=(req,res)=>{
     res.send("users deleteProfile")
}

module.exports={deleteProfile,updateProfile,getProfile,signin,login,getAllUsers}