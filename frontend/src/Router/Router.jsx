import { Children } from "react";
import {createBrowserRouter,RouterProvider,} from "react-router-dom";
import App from "../App";
import Home from "../Pages/Home";
import PostJob from "../Pages/PostJob";
import MyJobs from "../Pages/MyJobs";
import UpdateJob from "../Pages/UpdateJob";
import Login from "../Pages/Login";
import Signup from "../Pages/Signup";
import JobDetails from "../Pages/JobDetails";
import Users from "../Pages/Users";
import Recommender from "../Pages/Recommender";

  const router = createBrowserRouter([
    {
      path: "/",
      element: <App/>,
      children: [
        {path: "/", element: <Home/> },
        {
          path: "/post-job",
          element: <PostJob/>
        },
        {
          path: "/my-job",
          element: <MyJobs/>
        },
        {
          path: "edit-job/:id",
          element: <UpdateJob/>,
          loader: ({params}) => fetch(`http://localhost:3000/all-jobs/${params.id}`)
        },
        {
          path: "/job/:id",
          element:<JobDetails/>
        },{
          path:"/users",
          element: <Users/>
          },
          {
            path:"/recommender",
            element: <Recommender/>
            }
      ],
     
    },
    {
      path: "/login",
      element: <Login/>
    },
    {
      path: "/signup",
      element: <Signup/>
    }
  ]);
export default router;  