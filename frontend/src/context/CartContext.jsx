import React, { createContext, useReducer, useContext } from 'react'

const CartStateContext = createContext()
const CartDispatchContext = createContext()

function reducer(state, action){
  switch(action.type){
    case 'ADD':{
      const existing = state.find(i => i.id === action.product.id)
      if(existing){
        return state.map(i => i.id === action.product.id ? { ...i, qty: i.qty + (action.qty||1) } : i)
      }
      return [...state, { ...action.product, qty: action.qty || 1 }]
    }
    case 'REMOVE':
      return state.filter(i => i.id !== action.id)
    case 'CLEAR':
      return []
    case 'SET_QTY':
      return state.map(i => i.id === action.id ? { ...i, qty: action.qty } : i)
    default:
      return state
  }
}

export function CartProvider({ children }){
  const [state, dispatch] = useReducer(reducer, [])
  return (
    <CartDispatchContext.Provider value={dispatch}>
      <CartStateContext.Provider value={state}>
        {children}
      </CartStateContext.Provider>
    </CartDispatchContext.Provider>
  )
}

export function useCart(){
  return useContext(CartStateContext)
}
export function useCartDispatch(){
  return useContext(CartDispatchContext)
}
