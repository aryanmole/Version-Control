const jwt = require("jsonwebtoken")
const bcrypt= require("bcrypt")
const {MongoClient, ReturnDocument} = require("mongodb")
const dotenv = require("dotenv")
var ObjectId=require("mongodb").ObjectId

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


async function getAllUsers(req,res){
   try{
     await connectClient();
     const db=client.db("githubClone")
     const usersCollection = db.collection("users")

     const user= await usersCollection.find({}).toArray();  //.toArray() is a method that converts a MongoDB Cursor into a JavaScript array.
     res.json(user)
   }catch(err){
          console.log("Error in login=",err.message)
          res.status(500).json({message:"Server error"})
     }
}




async function getProfile(req,res){
    const currentId=req.params.id;
     try{
          await connectClient();
          const db=client.db("githubClone")
          const usersCollection = db.collection("users")
          
          const user=await usersCollection.findOne({
               _id: new ObjectId(currentId)
          })
          if(!user){
               return res.status(404).json({message:"invalid credentials"})
          }

          res.send(user)
     
     }catch(err){
          console.log("Error in login=",err.message)
          res.status(500).json({message:"Server error"})
     }
}

async function updateProfile(req, res) {
    const currentId = req.params.id;
    const { email, password } = req.body;

    try {
        let updateField = {};

        if (email) {
            updateField.email = email;
        }

        if (password) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);
            updateField.password = hashedPassword;
        }

        await connectClient();

        const db = client.db("githubClone");
        const usersCollection = db.collection("users");

        console.log("ID received:", currentId);
          console.log("ObjectId:", new ObjectId(currentId));
          console.log("Update:", updateField);

        const result = await usersCollection.findOneAndUpdate(
            {
                _id: new ObjectId(currentId)
            },
            {
                $set: updateField
            },
            {
                returnDocument: "after"
            }
        );

        console.log("Result:", result);

        if (!result) {
            return res.status(404).json({
                message: "user not found"
            });
        }

        res.send(result);

    } catch (err) {
        console.log("Error in updateProfile =", err.message);

        res.status(500).json({
            message: "Server error"
        });
    }
}

async function deleteProfile(req,res){
     const currentId=req.params.id;

     try{
          await connectClient();
          const db=client.db("githubClone")
          const usersCollection = db.collection("users")

          const result=await usersCollection.deleteOne({
               _id: new ObjectId(currentId)
          })

          if(result.deletedCount===0){
               return res.status(404).json({message:"user not found"})
          }

          res.json({message:"user profile deleted"})

     }catch(err){
          console.log("Error in login=",err.message)
          res.status(500).json({message:"Server error"})
     }

}

module.exports={deleteProfile,updateProfile,getProfile,signin,login,getAllUsers}