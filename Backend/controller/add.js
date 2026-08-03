const fs = require('fs').promises;
const path= require("path")

async function addRepo(filePath) {    //copies the file and saves it in apnaGit

    const repoPath=path.resolve(process.cwd(),".apnaGit")
    const stagingPath=path.resolve(repoPath,"staging")

    try{
        await fs.mkdir(stagingPath,{recursive:true})
        const fileName=path.basename(filePath)
        await fs.copyFile(filePath,path.join(stagingPath,fileName))  //to create a copy of inittialised repo
        console.log(`File ${fileName} added to staging area`)
    }catch(err){
        console.log("Error",err)
    }
}

module.exports={addRepo}