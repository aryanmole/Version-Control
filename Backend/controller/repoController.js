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

async function getAllRepositories (req,res){

    try{

        const repositories = await Repository.find({}).populate("owner").populate("issues");

        res.json(repositories)

    }catch(err){
          console.log("Error during repo creation=",err.message)
          res.status(500).json({message:"Server error"})
     }

}

async function fetchRepositoryById(req,res){
    const userId = req.params.id
    try{
        const repositories = await Repository.find({_id:userId}).populate("owner").populate("issues");

        res.json(repositories)

    }catch(err){
          console.log("Error during repo creation=",err.message)
          res.status(500).json({message:"Server error"})
     }
}

async function fetchRepositoryByName(req,res){
    const userId = req.params.name
    try{
        const repositories = await Repository.find({name:userId}).populate("owner").populate("issues");

        

        res.json(repositories)

    }catch(err){
          console.log("Error during repo creation=",err.message)
          res.status(500).json({message:"Server error"})
     }}

async function fetchRepositoriesForCurrentUser(req,res){
  const { userId }= req.params
    try{
        const repositories = await Repository.find({owner:userId}).populate("owner").populate("issues");

        if(!repositories || repositories.length===0){
            res.status(404).json({error:"user repo not found"})
        }

        res.json(repositories)

    }catch(err){
          console.log("Error during repo creation=",err.message)
          res.status(500).json({message:"Server error"})
     }
}

async function updateRepositoryById(req,res){
    const {id} = req.params
    const {content,description} = req.body

    try{
        const repositories = await Repository.findById(id);

        if(!repositories){
            res.status(404).json({error:"user repo not found"})
        }

        repositories.content.push(content)
        repositories.description = description

        const updateUser = await repositories.save()
        res.json({message:"repo content,desc updated",repositories:updateUser})

    }catch(err){
          console.log("Error during repo creation=",err.message)
          res.status(500).json({message:"Server error"})
     }
}

async function toggleVisibilityById(req,res){
    const {id} = req.params

    try{
        const repositories = await Repository.findById(id);

        if(!repositories){
            res.status(404).json({error:"user repo not found"})
        }

        repositories.visibility = !repositories.visibility

        const updateUser = await repositories.save()
        res.json({message:"repo toggled successfully",repositories:updateUser})

    }catch(err){
          console.log("Error during repo creation=",err.message)
          res.status(500).json({message:"Server error"})
     }
}

async function deleteRepositoryById(req,res){
     const {id} = req.params

    try{
        const repositories = await Repository.findByIdAndDelete(id);

        if(!repositories){
            res.status(404).json({error:" repo not exist"})
        }

        res.json({message:"repo toggled successfully"})

    }catch(err){
          console.log("Error during repo creation=",err.message)
          res.status(500).json({message:"Server error"})
     }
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