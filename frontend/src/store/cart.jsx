
import React, { createContext, useContext, useReducer, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './auth';

const CartState = createContext();
const CartDispatch = createContext();

function reducer(state, action){
  switch(action.type){
    case 'set': return action.cart || {};
    case 'add': {
      const prev = {...state};
      const p = action.product;
      const exists = prev[p._id] || {...p, qty:0};
      exists.qty = (exists.qty||0) + (action.qty||1);
      prev[p._id] = exists;
      return prev;
    }
    case 'remove': {
      const prev = {...state};
      delete prev[action.id];
      return prev;
    }
    case 'clear': return {};
    default: return state;
  }
}

export function CartProvider({children}){
  const [state, dispatch] = useReducer(reducer, JSON.parse(localStorage.getItem('cart')||'{}'));
  const auth = useAuth();

  useEffect(()=>{
    localStorage.setItem('cart', JSON.stringify(state));
    if (auth.token){
      axios.post('/api/cart/save', {cart: state}, { headers: { Authorization: 'Bearer ' + auth.token, 'X-Lang': localStorage.getItem('lang')||'en' }})
        .catch(()=>{});
    }
  }, [state, auth.token]);

  return (
    <CartDispatch.Provider value={dispatch}>
      <CartState.Provider value={state}>
        {children}
      </CartState.Provider>
    </CartDispatch.Provider>
  )
}

export function useCart(){ return [useContext(CartState), useContext(CartDispatch)]; }
