import React from 'react'
import Home from './pages/Home'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainPage from './component/MainPage'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import About from './pages/About'
import Login from './pages/Login'
import PrivateRouting from './privaterouting/PrivateRouting'
import Dashboard from './pages/Dashboard'

const RouterLayout = () => {
  //accept array and default patah execute
  const routes = createBrowserRouter([

    {
      path: "/",
      element: <MainPage />,
      children: [

        {
          path: "/home",
          element: <Home />
        },
        {
          path: "/about",
          element: <About />

        },

        {
          path: "/Project",
          element: <Projects />
        },
        {
          path: "/contact",
          element: <Contact />
        },
        {
          path:"/login",
          element:<Login/>
        },
        {
          path:"/dashboard",
          element:<PrivateRouting>
             <Dashboard/>
          </PrivateRouting>
        }
      ]
    }
  ])
  return <RouterProvider router={routes} />
}

export default RouterLayout
