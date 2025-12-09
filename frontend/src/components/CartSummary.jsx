import React from 'react'
import { Link } from 'react-router-dom'

export default function CartSummary({ items = [] }){
  const sum = items.reduce((s,i) => {
    const price = typeof i.price === 'string' ? parseFloat(i.price.replace(/[^0-9.]/g, '')) : Number(i.price || 0)
    return s + (isNaN(price) ? 0 : price) * (i.qty||1)
  }, 0)
  return (
    <aside className="cart-summary glass-panel">
      <h3>Ваш заказ</h3>
      <div className="items">
        {items.map(i => (
          <div key={i.id} className="cart-item">
            <img src={i.image || '/placeholder.png'} alt="" className="cart-thumb" />
            <div className="cart-info">
              <div className="name">{i.title}</div>
              <div className="meta">Кол-во: {i.qty || 1}</div>
            </div>
            <div className="price">{i.price} ₸</div>
          </div>
        ))}
      </div>
      <div className="totals">
        <div className="row"><span>Сумма</span><span>{sum} ₸</span></div>
        <div className="row"><span>Доставка</span><span>Бесплатно</span></div>
        <div className="row total"><strong>Итого</strong><strong>{sum} ₸</strong></div>
        <Link to="/checkout" className="btn-primary">Оформить заказ</Link>
      </div>
    </aside>
  )
}
