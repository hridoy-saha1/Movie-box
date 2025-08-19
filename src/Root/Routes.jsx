import {
  createBrowserRouter,
  Router,
  RouterProvider,
} from "react-router";
import Root from "./Root";
import Error from "../Error/Error";
import Home from "../Pages/Home";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import MovieDetails from "../Pages/MovieDetails";
import PrivateRoute from "../Provider/PrivateRoute";
import MyProofiles from "../Pages/MyProofiles";
import Forgate from "../Pages/Forgate";
import Extra from "../Pages/Extra";
import MorePage from "../Pages/MorePage";

 export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    errorElement:<Error></Error>,
    children:[{
      index:true,
       path: "/",
       Component:Home,
        loader:()=>fetch('/movie.json')
    },
    {
      path:"/login",
      Component:Login
    },
    {
      path:"/register",
      Component:Register
    },
    {
      path:"/details/:id",
      element:(<PrivateRoute><MovieDetails></MovieDetails></PrivateRoute>),
      loader:()=>fetch('/movie.json')
    }
    ,
    {
      path:"/myProfile",
       element:(<PrivateRoute><MyProofiles></MyProofiles></PrivateRoute>)
    }
    ,
    {
      path:"/forgot",
      element:<Forgate></Forgate>
    },
    {
      path:"/more",
     element:(<PrivateRoute><MorePage></MorePage></PrivateRoute>)
    }

  
  
  
  ]
  },
]);
