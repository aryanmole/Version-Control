const yargs = require("yargs");
const {hideBin} = require("yargs/helpers")
const {initRepo} = require('./controller/init.js')
const {addRepo} = require("./controller/add.js")
const {pullRepo} = require("./controller/pull.js")
const {revertRepo} = require("./controller/revert.js")
const {commitRepo} = require("./controller/commit.js")
const {pushRepo} = require("./controller/push.js")

yargs(hideBin(process.argv))
.command('init',"Initiliase a new repository",{},initRepo)
.command("add","Add a new file in repository",(yargs)=>{
    yargs.positional("file",{
        describe:"File added to staging area",
        type:"string",
    });
},addRepo)
.command("push","push a new file in repository",(yargs)=>{
    yargs.positional("file",{
        describe:"File pushed to staging area",
        type:"string",
    });
},pushRepo)
.command("pull","Pull a new file in repository",(yargs)=>{
    yargs.positional("file",{
        describe:"File pulled from existing repository",
        type:"string",
    });
},pullRepo)
.command("revert","Revert a file in repository",(yargs)=>{
    yargs.positional("file",{
        describe:"Revert a file from staging area",
        type:"string",
    });
},revertRepo)
.command("commit","File is commited in a repository",(yargs)=>{
    yargs.positional("file",{
        describe:"commit a file from staging area",
        type:"string",
    });
},commitRepo)
.demandCommand(1,"You need atleast one cmd").help().argv

