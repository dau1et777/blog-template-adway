import React from 'react'

export default function ProductCard({product, onAdd}){
  return (
    <article className="product-card glass-panel">
      <div className="product-card__img-wrap">
        <img className="product-card__img" src={product.image || '/placeholder.png'} alt={product.title} />
      </div>
      <div className="product-card__body">
        <div className="product-category">{(product.category||'').toUpperCase()}</div>
        <h3 className="product-title">{product.title}</h3>
        <div className="product-bottom">
          <div className="product-price">{product.price ? product.price + ' ₸' : ''}</div>
          <button aria-label="Добавить" className="add-circle" onClick={() => onAdd(product)}>+</button>
        </div>
      </div>
    </article>
  )
}
