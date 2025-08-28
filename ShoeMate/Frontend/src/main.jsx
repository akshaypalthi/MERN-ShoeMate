import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Main from './pages/main/Main.jsx'
import Category from './pages/CategoryBased/Category.jsx'
import SignUp from './pages/Signin/SignUp.jsx'
import Product from './pages/Product/Product.jsx'
import Cart from './pages/Cart/Cart.jsx'
import Checkout from './pages/Checkout/Checkout.jsx'
import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom'
import ShopContextProvider from './Context/ShopContext.jsx'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App />}>
      <Route path='' element={<Main />} />
      <Route path='/womens' element={<Category value="Girl" />} />
      <Route path='/Mens' element={<Category value="Boy" />} />
      <Route path='Signup' element={<SignUp />} />
      <Route path='/cart' element={<Cart />} />
      <Route path='/checkout' element={<Checkout />} />
      <Route path='/Product/:productid' element={<Product />} />
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ShopContextProvider >
      <RouterProvider router={router} />
    </ShopContextProvider>
  </StrictMode>,
)
