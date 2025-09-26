import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import './index.css'
import App from './App.jsx'
import Home from "./pages/Home.jsx"
import About from "./pages/About.jsx"
import Layout from './pages/Layout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Products from './pages/Products.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import ListItemPage from './components/rentProductDetailComponents/ListItemPage.jsx';
import UserContextProvider from './contextApi/UserContextProvider.jsx';


const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout/>}>

    <Route path='' element={<Home/>}/>
    <Route path='about' element={<About/>}/>
    <Route path='dashboard' element={<Dashboard/>}/>
    <Route path='login' element={<Login/>}/>
    <Route path='register' element={<Register/>}/>
    <Route path='products' element={<Products/>}/>
    <Route path='productDetail' element={<ProductDetail/>}/>
    <Route path='rentItem' element={<ListItemPage/>}/>
    

    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserContextProvider>
    <RouterProvider  router={router}/>
    </UserContextProvider>
  </StrictMode>,
)
