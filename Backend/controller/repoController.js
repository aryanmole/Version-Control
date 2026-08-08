const mongoose = require("mongoose")
const Repository = require("../models/repoModel")
const User=require("../models/userModel")
const Issue=require("../models/issueModel")

async function createRepository(req,res){
    
    const{name,description,content,visibility,owner,issues} = req.body
    try{
        if(!name){
            return res.status(400).json({error:"Repo name required"})
        }

        if(!mongoose.Types.ObjectId.isValid(owner)){
            return res.status(400).json({error:"Owner name required"})
        }

        const newRepository = new Repository({
            name,description,content,issues,owner,visibility
        })

        const result = await newRepository.save();

        res.status(201).json({message:"new repo created",repositoryId:result._id})

    }catch(err){
          console.log("Error during repo creation=",err.message)
          res.status(500).json({message:"Server error"})
     }
}

async function fetchRepositoryById(req,res){
    res.send("fetchRepositoryById")
}

async function getAllRepositories(req,res){
    res.send("getAllRepositories")
}

async function fetchRepositoryByName(req,res){
    res.send("fetchRepositoryByName")
}

async function fetchRepositoriesForCurrentUser(req,res){
    res.send("fetchRepositoriesForCurrentUser")
}

async function updateRepositoryById(req,res){
    res.send("updateRepositoryById")
}

async function toggleVisibilityById(req,res){
    res.send("toggleVisibilityById")
}

async function deleteRepositoryById(req,res){
    res.send("deleteRepositoryById")
}

module.exports={
    deleteRepositoryById,
    toggleVisibilityById,
    updateRepositoryById,
    fetchRepositoriesForCurrentUser,
    getAllRepositories,
    fetchRepositoryByName,
    fetchRepositoryById,
    createRepository
}