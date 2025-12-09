import React from 'react'
import ProductCard from './ProductCard'

export default function ProductList({ products = [], onAdd }){
  if(!products.length) return <div className="empty">Товары не найдены</div>
  return (
    <div className="product-list">
      {products.map(p => (
        <ProductCard key={p.id} product={p} onAdd={onAdd} />
      ))}
    </div>
  )
}
