const fs = require('fs')
const path = require('path')
const {promisify} = require("util") //package from node to check if repo exist

const readdir = promisify(fs.readdir)
const copfile=promisify(fs.copyFile)

async function revertRepo(commitId) {
    const repoPath=path.resolve(process.cwd(),".apnaGit") //process.cwd give cwd and path.resolve creates a path  
    const commitPath=path.join(repoPath,"commits")  //to add commit in repoPath

    try{
        const commitDir=path.join(commitPath,commitId) //join commit's path with id
        const files= await readdir(commitDir) // checks if path exist
        const parentdir=path.resolve(repoPath,"..")

        for(file of files){
            await copfile(path.join(commitDir,file),path.join(parentdir,file))
        }
        console.log(`commit ${commitId} reverted successfully`)

    }catch(err){
        console.log("Unable to revert",err)
    }
}

module.exports={revertRepo}