import { createBrowserRouter } from "react-router-dom";
import { Signin } from "../pages/main/signin";
import { Signup } from "../pages/main/signup";
import { AuthLayout } from "../pages/auth/auth-layouth";
import { Profile } from "../pages/auth/profile";
import { Posts } from "../pages/auth/posts";
import { Messages } from "../pages/auth/messages";
import { Followings } from "../pages/auth/followings";
import { Settings } from "../pages/auth/settings";
import { Followers } from "../pages/auth/followers";
export const routes = createBrowserRouter([
    {path:'/',element:<Signin/>},
    {path:'/signin',element:<Signin/>},
    {path:'/signup',element:<Signup/>},
    {path:'/profile',element:<AuthLayout/>,
        children:[
            {path: '',element:<Profile/>},
            {path: 'posts',element:<Posts/>},
            {path: 'messages',element:<Messages/>},
            {path: 'followings',element:<Followings/>},
            {path: 'settings',element:<Settings/>},
            {path: 'followers',element:<Followers/>},
        ]
    },


])