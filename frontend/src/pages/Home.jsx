import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Filters from '../components/Filters'
import ProductList from '../components/ProductList'
import CartSummary from '../components/CartSummary'
import api from '../api/client'
import { useCart, useCartDispatch } from '../context/CartContext'

export default function Home(){
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [q, setQ] = useState('')
  const [filters, setFilters] = useState({})
  const cart = useCart()
  const dispatch = useCartDispatch()

  useEffect(()=>{
    fetchProducts()
    // fetch categories (from API or derive)
    api.get('/items').then(r => {
      const data = Array.isArray(r.data) ? r.data : []
      setCategories([...new Set(data.map(p=>p.category).filter(Boolean))])
    }).catch((err)=>{
      console.error('Failed to fetch categories:', err.message)
    })
  }, [])

  useEffect(()=>{ fetchProducts() }, [q, filters])

  function fetchProducts(){
    const params = {}
    if(q) params.q = q
    if(filters.category) params.category = filters.category
    if(filters.sort) params.sort = filters.sort
    api.get('/items', { params }).then(r => {
      const data = Array.isArray(r.data) ? r.data : []
      setProducts(data)
    }).catch((err)=>{
      console.error('Failed to fetch products:', err.message)
    })
  }

  function handleAdd(product){
    dispatch({ type: 'ADD', product })
  }

  return (
    <div>
      <Header onSearch={setQ} />
      <main className="container main-grid">
        <Filters categories={categories} onChange={val => setFilters(prev => ({...prev, ...val}))} />
        <section className="catalog">
          <h2>Каталог товаров</h2>
          <ProductList products={products} onAdd={handleAdd} />
        </section>
        <CartSummary items={cart} />
      </main>
    </div>
  )
}
