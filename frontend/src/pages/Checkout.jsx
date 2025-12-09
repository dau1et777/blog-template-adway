import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart, useCartDispatch } from '../context/CartContext'
import api from '../api/client'

export default function Checkout(){
  const cart = useCart()
  const dispatch = useCartDispatch()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', phone: '', name: '', address: '', city: '', zip: '' })
  const [loading, setLoading] = useState(false)

  const total = cart.reduce((s,i)=>{
    const price = typeof i.price === 'string' ? parseFloat(i.price.replace(/[^0-9.]/g, '')) : Number(i.price || 0)
    return s + (isNaN(price) ? 0 : price) * (i.qty||1)
  }, 0)

  function handleSubmit(e){
    e.preventDefault()
    setLoading(true)
    const payload = {
      customer: form,
      items: cart,
      total
    }
    api.post('/orders', payload).then(()=>{
      dispatch({ type: 'CLEAR' })
      alert('Заказ успешно отправлен!')
      navigate('/')
    }).catch((err)=>{
      console.error('Order error:', err.message)
      alert('Ошибка отправки заказа: ' + err.message)
    }).finally(()=>setLoading(false))
  }

  return (
    <div>
      <header className="container"><h2>Оформление заказа</h2></header>
      <main className="container checkout-grid">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h3>Контактная информация</h3>
          <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
          <input placeholder="Телефон" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} />
          <h3>Адрес доставки</h3>
          <input placeholder="ФИО" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
          <input placeholder="Адрес" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} />
          <input placeholder="Город" value={form.city} onChange={e=>setForm({...form,city:e.target.value})} />
          <input placeholder="Индекс" value={form.zip} onChange={e=>setForm({...form,zip:e.target.value})} />
          <button className="btn-primary" type="submit" disabled={loading}>{loading? 'Отправка...' : 'Подтвердить заказ'}</button>
        </form>
        <aside className="order-summary">
          <h4>Ваш заказ</h4>
          {cart.map(i=> (
            <div key={i.id} className="order-item">
              <div>{i.title} x{i.qty}</div>
              <div>{i.price * i.qty} ₸</div>
            </div>
          ))}
          <div className="order-total">Итого: <strong>{total} ₸</strong></div>
        </aside>
      </main>
    </div>
  )
}
