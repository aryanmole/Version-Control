const yargs = require("yargs");
const {hideBin} = require("yargs/helpers")
const {initRepo} = require('./controller/init.js')
const {addRepo} = require("./controller/add.js")

yargs(hideBin(process.argv))
.command('init',"Initiliase a new repository",{},initRepo)
.command("add","Add a new file in repository",(yargs)=>{
    yargs.positional("file",{
        describe:"File added to staging area",
        type:"string",
    });
},addRepo)
.demandCommand(1,"You need atleast one cmd").help().argv

