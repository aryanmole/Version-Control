const express = require("express")
const dotenv = require("dotenv")
const cors = require("cors") //allows only necessary ports on the browser like we can hide backend ports and show only frontend
const bodyParser = require("body-parser")//typecasting from json to js
const http= require("http")
const mongoose = require("mongoose")
const {Server} = require("socket.io") //socket is used to handle issues

const yargs = require("yargs");
const {hideBin} = require("yargs/helpers")
const {initRepo} = require('./controller/init.js')
const {addRepo} = require("./controller/add.js")
const {pullRepo} = require("./controller/pull.js")
const {revertRepo} = require("./controller/revert.js")
const {commitRepo} = require("./controller/commit.js")
const {pushRepo} = require("./controller/push.js")
const mainRouter = require("./routes/main.router.js")
const repoRouter=require("./routes/repo.router.js")

dotenv.config()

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
    const app=express()
    const port=process.env.PORT || 3000
    const mongo_uri=process.env.MONGODB_URI

    app.use(bodyParser.json())
    app.use(express.json())

    mongoose.connect(mongo_uri)
    .then(()=>{console.log("mongodb connected")})
    .catch((err)=>{console.log(err)})

    app.use(cors({origin:"*"}))

    app.use("/",mainRouter)

    let user="test"
    const httpServer=http.createServer(app) //used to handle http req
    const io=new Server(httpServer,{
        cors:{
            origin:"*",
            methods:["GET","POST"]
        }
    })

    io.on("connection",(socket)=>{
        socket.on("join room",(userId)=>{
            user=userId,
            console.log("==========")
            console.log(user)
            console.log("==========")
            socket.join(userId)
        })
    })

    const db=mongoose.connection

    db.once("open",async ()=>{
        console.log("crud operations called")
    })

    httpServer.listen(port,()=>{
        console.log(`Server is listening on port ${port}`)
    })
}