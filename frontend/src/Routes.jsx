import { useNavigate, useRoutes, useLocation } from 'react-router-dom'
import Dashboard from './components/dashboard/Dashboard'
import Login from './components/auth/Login'
import Signup from './components/auth/Signup'
import Profile from './components/user/Profile'
import { useAuth } from './authContext'
import { useEffect } from 'react'

const ProjectRoutes= ()=>{
    const {currentUser,setCurrentUser} = useAuth()
    const navigate = useNavigate()
    const location = useLocation()

    useEffect(()=>{
        const userIdFromStorage = localStorage.getItem("userId")
        const publicPaths = ["/auth", "/signup"]

        if(userIdFromStorage && !currentUser){
            setCurrentUser(userIdFromStorage)
        }
        if(!userIdFromStorage && !publicPaths.includes(location.pathname)){ //so user can navigate to only auth if he try to access other route
            navigate("/auth")
        }

        if(userIdFromStorage && location.pathname==="/auth"){//if logged in redirect to /
            navigate("/")
        }
        
    },[currentUser, location.pathname, navigate, setCurrentUser]) // if any value of these changes that would trigger a reload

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