const express=require('express')
const userController = require("../controller/userController.js")
const userRouter= express.Router()


userRouter.get("/allUser",userController.getAllUsers);
userRouter.post("/login",userController.login);
userRouter.post("/signin",userController.signin);
userRouter.get("/getProfile/:id",userController.getProfile);
userRouter.put("/updateProfile/:id",userController.updateProfile);
userRouter.delete("/deleteProfile/:id",userController.deleteProfile);

module.exports=userRouter