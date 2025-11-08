import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Product from './components/Product'
import {BrowserRouter as Router,Routes,Route}from 'react-router-dom'
import ProductDetail from './components/ProductDetail'
import SearchItem from './components/SearchItem'
import Cart from './components/Cart'

function App() {
  return (
    <>
    <Router>
      <Navbar />
      <Routes>
        <Route path='/'element={<Product/>}/>
        <Route path='/product/:id' element={<ProductDetail/>}/>
        <Route path='/search/:term' element={<SearchItem/>}/>
        <Route path='/Cart/' element={<Cart/>}/>
       
       </Routes>
      
      
      </Router>
     
    </>
  )
}

export default App


