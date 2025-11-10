
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useAuth } from '../store/auth'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function AdminPanel(){
  const { user, token } = useAuth();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({title:'', price:'', desc:'', image:''});
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(()=>{
    if (!token || !user || user.role !== 'admin'){ navigate('/'); return; }
    fetchProducts();
  }, [token, user]);

  function fetchProducts(){
    axios.get('/api/products')
      .then(res=> setProducts(res.data))
      .catch(()=> {});
  }

  function submit(e){
    e.preventDefault();
    axios.post('/api/admin/products', form, { headers: { Authorization: 'Bearer ' + token, 'X-Lang': localStorage.getItem('lang')||'en' }})
      .then(res=> { window.appToast(t('create_product') + ' - OK'); setForm({title:'', price:'', desc:'', image:''}); fetchProducts(); })
      .catch(err=> window.appToast('Create failed'));
  }

  function del(id){
    axios.delete('/api/admin/products/' + id, { headers: { Authorization: 'Bearer ' + token, 'X-Lang': localStorage.getItem('lang')||'en' }})
      .then(()=> { window.appToast(t('delete')); fetchProducts(); })
      .catch(()=> window.appToast('Delete failed'));
  }

  return (
    <div className='container mx-auto p-4'>
      <h2 className='text-xl font-bold mb-4'>{t('admin_panel')}</h2>
      <div className='bg-white p-4 rounded shadow mb-4'>
        <form onSubmit={submit} className='space-y-2'>
          <div>
            <label className='block text-sm'>{t('title')}</label>
            <input className='w-full border px-2 py-1' value={form.title} onChange={e=>setForm({...form, title: e.target.value})} />
          </div>
          <div>
            <label className='block text-sm'>{t('price')}</label>
            <input className='w-full border px-2 py-1' value={form.price} onChange={e=>setForm({...form, price: e.target.value})} />
          </div>
          <div>
            <label className='block text-sm'>{t('description')}</label>
            <input className='w-full border px-2 py-1' value={form.desc} onChange={e=>setForm({...form, desc: e.target.value})} />
          </div>
          <div>
            <label className='block text-sm'>Image URL</label>
            <input className='w-full border px-2 py-1' value={form.image} onChange={e=>setForm({...form, image: e.target.value})} />
          </div>
          <div>
            <button className='px-3 py-1 bg-green-600 text-white rounded' type='submit'>{t('create_product')}</button>
          </div>
        </form>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
        {products.map(p=>(
          <div key={p._id || p.title} className='bg-white p-3 rounded shadow'>
            <div className='font-semibold'>{p.title}</div>
            <div className='text-sm text-gray-600'>${p.price}</div>
            <div className='mt-2'>{p.desc}</div>
            <div className='mt-3 flex gap-2'>
              <button className='px-2 py-1 bg-red-500 text-white rounded' onClick={()=>del(p._id)}> {t('delete')} </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
