import { useContext , createContext, useEffect, useState, Children } from "react";

const AuthContext = createContext()  //stores if user is logged in

export const useAuth = ()=>{
    return useContext(AuthContext)   //useAuth takes data stored in AuthContext
}

export const AuthProvider = ({children})=>{
    const [currentUser,setCurrentUser] = useState(null)
    useEffect(()=>{
        const userId = localStorage.getItem('userId')
        if(userId){
            setCurrentUser(userId)
        }
    },[]);

    const value = {
        currentUser,setCurrentUser
    }
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>  // makes value available to all components (value is setCurrentUser)
}


//this is used so that in every route user is checked if he is logged in . if not then not accessible