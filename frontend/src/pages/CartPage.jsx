
import React from 'react'
import { useCart } from '../store/cart'
import { useTranslation } from 'react-i18next'

export default function CartPage(){
  const [state, dispatch] = useCart();
  const items = Object.values(state||{});
  const total = items.reduce((s,i)=>s + (i.price * i.qty), 0).toFixed(2);
  const { t } = useTranslation();

  return (
    <div className='container mx-auto p-4'>
      <h2 className='text-xl font-bold mb-4'>{t('your_cart')}</h2>
      {items.length===0? <p>{t('your_cart')} is empty.</p> : (
        <div className='space-y-4'>
          {items.map(it=>(
            <div className='bg-white p-4 rounded shadow flex items-center justify-between' key={it._id}>
              <div className='flex items-center gap-4'>
                <img src={it.image||'/assets/placeholder.png'} alt='' className='w-20 h-20 object-cover rounded' />
                <div>
                  <div className='font-semibold'>{it.title}</div>
                  <div className='text-sm text-gray-600'>{t('qty')}: {it.qty}</div>
                </div>
              </div>
              <div className='text-right'>
                <div className='font-semibold'>${(it.price*it.qty).toFixed(2)}</div>
                <button className='mt-2 text-sm text-red-600' onClick={()=>dispatch({type:'remove', id: it._id})}>Remove</button>
              </div>
            </div>
          ))}
          <div className='text-right font-bold'>Total: ${total}</div>
          <div className='text-right'><button className='px-4 py-2 bg-green-600 text-white rounded' onClick={()=>{ alert('Checkout stub — implement payment gateway'); dispatch({type:'clear'}) }}>{t('checkout')}</button></div>
        </div>
      )}
    </div>
  )
}
