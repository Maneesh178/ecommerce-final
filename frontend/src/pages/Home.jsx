
import React, {useEffect, useState} from 'react'
import { useCart } from '../store/cart'
import { useAuth } from '../store/auth'
import axios from 'axios'
import { useTranslation } from 'react-i18next'

export default function Home(){
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [state, dispatch] = useCart();
  const auth = useAuth();
  const { t } = useTranslation();

  useEffect(()=>{
    fetch('/api/products').then(r=>r.json()).then(data=>{ setProducts(data); setLoading(false)}).catch(()=>setLoading(false));
  },[]);

  function addToCart(p){
    dispatch({type:'add', product: p});
    window.appToast(t('added_to_cart'));
  }

  function buyNow(p){
    if (!auth.token){
      window.appToast('Please login to purchase');
      return;
    }
    axios.post('/api/checkout', {item: p}, { headers: { Authorization: 'Bearer ' + auth.token, 'X-Lang': localStorage.getItem('lang')||'en' }})
      .then(res=> {
        window.appToast(t('purchase_success'));
      })
      .catch(()=> window.appToast('Purchase failed'));
  }

  return (
    <div className='container mx-auto p-4'>
      {loading? <p>Loading...</p> : (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
          {products.map(p=>(
            <div key={p._id} className='bg-white rounded shadow p-4'>
              <img src={p.image||'/assets/placeholder.png'} alt={p.title} className='h-40 w-full object-cover mb-3 rounded' />
              <h2 className='font-semibold'>{p.title}</h2>
              <p className='text-sm text-gray-600'>{p.desc}</p>
              <div className='mt-3 flex items-center justify-between'>
                <span className='font-bold'>${p.price}</span>
                <div className='flex gap-2'>
                  <button onClick={()=>buyNow(p)} className='px-3 py-1 bg-green-600 text-white rounded'>{t('buy_now')}</button>
                  <button onClick={()=>addToCart(p)} className='px-3 py-1 bg-indigo-600 text-white rounded'>{t('add_to_cart')}</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
