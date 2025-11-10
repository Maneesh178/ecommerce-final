
import React, {useEffect, useState} from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCart } from '../store/cart'
import { useAuth } from '../store/auth'
import axios from 'axios'
import { useTranslation } from 'react-i18next'

export default function Product(){
  const {id} = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [state, dispatch] = useCart();
  const auth = useAuth();
  const { t } = useTranslation();

  useEffect(()=>{
    fetch('/api/products/'+id).then(r=>r.json()).then(data=>{ setProduct(data); setLoading(false)}).catch(()=>setLoading(false));
  },[id]);

  if (loading) return <div className='p-4'>Loading...</div>;
  if (!product) return <div className='p-4'>{t('product_not_found')}</div>;

  function add(){
    dispatch({type:'add', product});
    window.appToast(t('added_to_cart'));
  }

  function buy(){
    if (!auth.token){ window.appToast('Please login to purchase'); return; }
    axios.post('/api/checkout', {item: product}, { headers: { Authorization: 'Bearer ' + auth.token, 'X-Lang': localStorage.getItem('lang')||'en' }})
      .then(()=> window.appToast(t('purchase_success')))
      .catch(()=> window.appToast('Purchase failed'));
  }

  return (
    <div className='container mx-auto p-4'>
      <Link to='/' className='text-indigo-600 mb-4 inline-block'>← Back</Link>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded shadow'>
        <img src={product.image||'/assets/placeholder.png'} alt={product.title} className='w-full h-96 object-cover rounded' />
        <div>
          <h1 className='text-2xl font-bold'>{product.title}</h1>
          <p className='mt-2 text-gray-700'>{product.desc}</p>
          <p className='mt-4 text-xl font-semibold'>${product.price}</p>
          <div className='mt-6 flex gap-3'>
            <button onClick={buy} className='px-4 py-2 bg-green-600 text-white rounded'>{t('buy_now')}</button>
            <button onClick={add} className='px-4 py-2 bg-indigo-600 text-white rounded'>{t('add_to_cart')}</button>
          </div>
        </div>
      </div>
    </div>
  )
}
