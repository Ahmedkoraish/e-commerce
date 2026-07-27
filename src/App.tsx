import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Layout from './layout/Layout'
import Home from './features/home/page/Home'
import Products from './features/products/page/Products'
import Cart from './features/cart/page/Cart'
import Login from './features/login/page/Login'
import Notfound from './features/notfound/page/Notfound'
import Signup from './features/signup/page/Signup'

export default function App() {

  const router = createBrowserRouter([
    {path:'' , element :<Layout/>,children:[
      {path:"" , element:<Home/>},
      {path:"products" , element:<Products/>},
      {path:"cart" , element:<Cart/>},
      {path:"login" , element:<Login/>},
      {path:"signup" , element:<Signup/>},
      {path:"*" , element:<Notfound/>},
    ]}
  ])

  return (
    <RouterProvider router={router}/>
  )
}
