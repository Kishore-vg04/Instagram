import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Viewstory from './Viewstory.jsx'
import Login from './Login.jsx'
import Home from './Home.jsx'
import Profile from './Profile.jsx'
import Message from './Message.jsx'
const router= createBrowserRouter(
  [
  {
    path:'/',
    element: <App/>
  },
  {
    path:'/home',
    element:<Home/>
  },
  {
    path: '/story/:id/:tot',
    element :<Viewstory/>
  },{
    path :'/login',
    element:<Login/>
  },
  {
    path:'/profile',
    element:<Profile/>
  },
{
  path:'/message',
  element:<Message/>
}
]
)
createRoot(document.getElementById('root')).render(
   <RouterProvider router={router}/>
)
