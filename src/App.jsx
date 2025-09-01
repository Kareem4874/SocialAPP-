import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout/Layout'
import Home from './components/Home/Home'
import Login from './components/Login/Login'
import Register from './components/Register/Register'
import UserPosts from './components/UserPosts/UserPosts'
import Notfound from './components/Notfound/Notfound'
import PostDetails from './components/PostDetails/PostDetails'
import { useContext } from 'react'
import { TokenContext } from './Context/TokenContext'
import { Navigate } from 'react-router-dom'
import { useQueryClient , QueryClientProvider , QueryClient } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

function App() {


  const queryClient =new QueryClient();

  let {token} = useContext(TokenContext);

  let routes = createBrowserRouter([
    { path:"", element: <Layout/>, children: [
      { index: true, element: token ? <Home/> : <Navigate to="/login" /> },
      { path: "userposts", element: token ? <UserPosts/> : <Navigate to="/login" /> },
      { path: "login", element: token ? <Navigate to="/" /> : <Login/> },
      { path: "register", element: token ? <Navigate to="/" /> : <Register/> },
      { path: "PostDetails/:id", element: token ? <PostDetails/> : <Navigate to="/login" /> },
      { path: "*", element: <Notfound/> },
    ] },
  ])

  return (
    <>
    <QueryClientProvider client={queryClient}>
    <RouterProvider router={routes}/>
    <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
    </>
  )
}

export default App
