import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Header({ onSearch }){
  const cart = useCart() || []
  const count = cart.reduce((s,i)=>s + (i.qty||1), 0)

  return (
    <header className="main-header">
      <div className="container header-row">
        <Link to="/" className="logo">Shop.co</Link>

        <div className="search-wrap">
          <input className="search-input" placeholder="Найти лучшие товары..." onChange={e => onSearch && onSearch(e.target.value)} />
        </div>

        <div className="header-actions">
          <Link to="/checkout" className="cart-link">🛒 <span className="cart-count">{count}</span></Link>
        </div>
      </div>
    </header>
  )
}
