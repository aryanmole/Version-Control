const getAllUsers=(req,res)=>{
    res.send("All users fetched")
}

const login=(req,res)=>{
     res.send("users loggedin successfully")
}

const signin=(req,res)=>{
     res.send("users singined in")
}

const getProfile=(req,res)=>{
     res.send("users getProfile")
}

const updateProfile=(req,res)=>{
     res.send("users updateProfile")
}

const deleteProfile=(req,res)=>{
     res.send("users deleteProfile")
}

module.exports={deleteProfile,updateProfile,getProfile,signin,login,getAllUsers}