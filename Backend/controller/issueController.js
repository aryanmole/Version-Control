const mongoose = require("mongoose")
const Repository = require("../models/repoModel")
const User=require("../models/userModel")
const Issue=require("../models/issueModel")

async function createIssue(req,res){
    const {title,description } =req.body
    const {id} = req.params
    try{
        const issue = new Issue({title,description,repository:id})
        await issue.save()
        res.status(201).json(issue)
    }catch(err){
          console.log("Error during issue creation=",err.message)
          res.status(500).json({message:"Server error"})
     }
}

async function updateIssueById(req,res){
    const {id} = req.params
     const {title,description,status } =req.body
    try{
        const issue = await Issue.findById(id)

        if(!issue){
            return res.status(404).json({message:"issue not found"})
        }

        issue.title=title
        issue.description=description
        issue.status=status
        await issue.save()
        res.status(201).json(issue)
    }catch(err){
          console.log("Error during issue creation=",err.message)
          res.status(500).json({message:"Server error"})
     }
}

async function deleteIssueById(req,res){
    const {id} = req.params
     
    try{
        const issue = await Issue.findByIdAndDelete(id)

        if(!issue){
            return res.status(404).json({message:"issue not exist"})
        }

        res.json({message:"issue deletd"})
    }catch(err){
          console.log("Error during issue creation=",err.message)
          res.status(500).json({message:"Server error"})
     }
}


async function getAllIssue(req,res){
    const {id} = req.params
    try{
        const repos= await Issue.find({repository:id})

        if(!repos){
            return res.status(404).json({message:"issue not exist"})
        }

        return res.status(200).json(repos)

    }catch(err){
          console.log("Error during issue creation=",err.message)
          res.status(500).json({message:"Server error"})
     }
}

async function getIssueById(req,res){
    const {id} = req.params
    try{
        const issue = await Issue.findById(id)

        if(!issue){
            return res.status(404).json({message:"issue not found"})
        }

        res.json(issue)
    }catch(err){
          console.log("Error during issue creation=",err.message)
          res.status(500).json({message:"Server error"})
     }
}

module.exports={
    getIssueById,
    getAllIssue,
    deleteIssueById,
    updateIssueById,
    createIssue
}