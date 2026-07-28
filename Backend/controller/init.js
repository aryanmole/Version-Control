const fs=require('fs').promises  //fs=file system promises=used to create file
const path=require("path")

async function initRepo(){
    const repoPath=path.resolve(process.cwd(),".apnaGit") // to create folder
    const commitPath=path.join(repoPath,"commits")        // to create folder

    try{
        await fs.mkdir(repoPath,{recursive:true})
        await fs.mkdir(commitPath,{recursive:true})
        await fs.writeFile(
            path.join(repoPath,"config.json"),
            JSON.stringify({bucket:process.env.S3_BUCKET})
        )
        console.log("repository Initiliased")
    }catch(err){
        console.log("Error",err)
    }
}

module.exports={initRepo}