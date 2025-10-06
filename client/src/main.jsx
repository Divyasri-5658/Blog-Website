import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import {Navigate,RouterProvider,createBrowserRouter} from 'react-router-dom'
import RootLayout from '../components/rootLayout';
import Home from '../components/Common/home'
import Signin from '../components/Common/Signin'
import Signup from '../components/Common/Signup'
import UserProfile from '../components/user/userProfile'
import AuthorProfile from '../components/Author/authorProfile'
import Articles from '../components/Common/Articles'
import ArticleById from '../components/Common/articleById'
import PostArticle from '../components/Author/postArticle'
import UserAuthorContext from './context/UserAuthorContext';
const browserRouterObj=createBrowserRouter([
  {
    path:"/",
    element:<RootLayout/>,
    children:[
      {
        path:"",
        element:<Home/>
      },
      {
        path:"signup",
        element:<Signup/>
      },{
        path:"signin",
        element:<Signin/>
      },
      {
        path:"user-profile/:email",
        element:<UserProfile/>,
        children:[
          {
            path:"articles",
            element:<Articles/>
          },
          {
            path:":articlesId",
            element:<ArticleById/>
          },
          {
            path:"",
            element:<Navigate to="articles"/>
          }
        ]
      },
      {
        path:"author-profile/:email",
        element:<AuthorProfile/>,
        children:[
          {
            path:"articles",
            element:<Articles/>
          },
          {
            path:":articlesbyid",
            element:<ArticleById/>
          },
          {
            path:"postarticle",
            element:<PostArticle/>
          },
          {
            path:"",
            element:<Navigate to="articles"/>
          }
        ]

      }
    ]
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserAuthorContext>
        <RouterProvider router={browserRouterObj}/>
      </UserAuthorContext>
  </StrictMode>,
)
