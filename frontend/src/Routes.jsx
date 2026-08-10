import {useNavigate,useRoutes} from 'react-router-dom'
import Dashboard from './components/dashboard/dashboard'
import Login from './components/auth/Login'
import Signup from './components/auth/Signup'
import Profile from './components/user/Profile'
import { useAuth } from './authContext'
import { useEffect } from 'react'

const ProjectRoutes= ()=>{
    const {currentUser,setCurrentUser} = useAuth()
    const navigate = useNavigate()

    useEffect(()=>{
        const userIdFromStorage = localStorage.getItem("userId")

        if(userIdFromStorage && !currentUser){
            setCurrentUser(userIdFromStorage)
        }
        if(!userIdFromStorage && !["/auth","/signup"].includes(window.location.pathname)){ //so user can navigate to only auth if he try to access other route
            navigate("/auth")
        }

        if(userIdFromStorage && window.location.pathname=="/auth"){//if logged in redirect to /
            navigate("/")
        }
        
    },[currentUser,navigate,setCurrentUser]) // if any value of these changes that would trigger a reload

    let element = useRoutes([
        {
            path:"/",
            element:<Dashboard/>
        },
        {
            path:"/auth",
            element:<Login/>
        },{
            path:"/signup",
            element:<Signup/>
        },{
            path:"/profile",
            element:<Profile/>
        }
    ])

    return element
}

export default ProjectRoutes;