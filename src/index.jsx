import React from 'react'
import ReactDOM from 'react-dom/client'
import './style.css'
//import { hello } from './demo.jsx'
//import { add } from './demo.jsx'
import { Gridex } from './components/gridex/grid.jsx'
import { List } from './components/gridex/listexample/List'
import Header from './components/header/Header.jsx'
import Counter from './components/handle event/eventhandle.jsx'
import Usestatee from './components/USESTATE/usestatee.jsx'
import Usestatee1 from './components/USESTATE/usestatee1.jsx'
import Comment from './components/USESTATE/comment.jsx'
import Useeffectex from './components/useeffect/useeffect.jsx'
import { Outlet, RouterProvider, createBrowserRouter } from 'react-router-dom'
import Error from './components/ErrorElement/Error.jsx'
import { Home } from './pages/home/Home.jsx'
import Products from './pages/products/products.jsx'
import Productss from './pages/products/products.jsx'
import Footer from './components/FOOTER/Footer.jsx'
import { Contactold } from './components/contact/Contactold.jsx'
import { Contactnew } from './components/contact/contactnew.jsx'
import CompA from './components/statemanagement/copmA/CompA.jsx'
import UserContent from './store/Contextapi.jsx'
import Cart from './components/Cart/Cart.jsx'
import { CartProvider } from './store/CartStore';
const root = ReactDOM.createRoot(document.getElementById('root'))

// eslint-disable-next-line react-refresh/only-export-components
const Applayout = () => {
  return (
    <>
   
        <Header />
        <Outlet />
        { }
        <Footer />
      
        </>
  )
}


const router = createBrowserRouter([
  {
    path: '/',
    element: <Applayout />,
    children: [
      {
        path: '/',
        element: <Home />
      },
      {
        path: '/counter',
        element: <Counter />
      },
      {
        path: '/comment',
        element: <Comment />
      },
      {
        path: '/products',
        element: <List />
      },
      {
        path: "/products/:id",
        element: <Productss />
      },
      {
      path: "products/products/:id",
      element: <Productss />
      },
      {
        path: "/contact",
        element: < Contactnew />
      },
      {
        path: "/stateuplifting",
        element: <CompA />
      },
      {
        path: "/cart",
        element: <Cart />
      }

    ],
    errorElement: <Error />
  },
])
root.render(<RouterProvider router={router} />)
