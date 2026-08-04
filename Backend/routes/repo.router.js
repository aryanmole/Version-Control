const express=require('express')
const repoController = require("../controller/repoController.js")
const repoRouter= express.Router()

repoRouter.post("/repo/create",repoController.createRepository);
repoRouter.get("/repo/:id",repoController.fetchRepositoryById);
repoRouter.get("/repo/:name",repoController.fetchRepositoryByName);
repoRouter.get("/repo/:userId",repoController.fetchRepositoriesForCurrentUser);
repoRouter.get("/repo/all",repoController.getAllRepositories);
repoRouter.put("/repo/update/:id",repoController.updateRepositoryById);
repoRouter.patch("/repo/toggle/:id",repoController.toggleVisibilityById);
repoRouter.delete("/repo/delete/:id",repoController.deleteRepositoryById);

module.exports=repoRouter