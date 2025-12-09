import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Checkout from './pages/Checkout'
import { CartProvider } from './context/CartContext'

export default function App(){
  return (
    <CartProvider>
      <div className="app-shell">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/checkout" element={<Checkout/>} />
        </Routes>
      </div>
    </CartProvider>
  )
}
