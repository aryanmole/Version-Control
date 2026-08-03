const yargs = require("yargs");
const {hideBin} = require("yargs/helpers")
const {initRepo} = require('./controller/init.js')
const {addRepo} = require("./controller/add.js")
const {pullRepo} = require("./controller/pull.js")
const {revertRepo} = require("./controller/revert.js")
const {commitRepo} = require("./controller/commit.js")
const {pushRepo} = require("./controller/push.js")

yargs(hideBin(process.argv))
.command('start',"Starts a new server",{},startServer)
.command('init',"Initiliase a new repository",{},initRepo)
.command("add <file>","Add a new file in repository",(yargs)=>{
    yargs.positional("file",{
        describe:"File added to staging area",
        type:"string",
    });
},(argv)=>{
    addRepo(argv.file)
})
.command("push","push a new file in repository",{},pushRepo)
.command("pull","Pull a new file in repository",{},pullRepo)
.command("revert <commitId>","Revert a file in repository",(yargs)=>{
    yargs.positional("commitId",{
        describe:"Revert a file from staging area",
        type:"string",
    });
},(argv)=>{
    revertRepo(argv.commitId)
})
.command("commit <message>","File is commited in a repository",(yargs)=>{
    yargs.positional("file",{
        describe:"commit a file from staging area",
        type:"string",
    });
},(args)=>{
    commitRepo(args.message)
})
.demandCommand(1,"You need atleast one cmd").help().argv

function startServer(){
    console.log("start server called")
}