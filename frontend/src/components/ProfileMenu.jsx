
import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth, useAuthDispatch } from '../store/auth'
import axios from 'axios'
import { useTranslation } from 'react-i18next'

export default function ProfileMenu(){
  const { user, token } = useAuth();
  const authDispatch = useAuthDispatch();
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({purchases:[]});
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(()=>{
    if (user && token){
      axios.get('/api/me', { headers: { Authorization: 'Bearer ' + token, 'X-Lang': localStorage.getItem('lang')||'en' }})
        .then(res=> setData({purchases: res.data.purchases || []}))
        .catch(()=> {});
    }
  }, [user, token]);

  if (!user) return (
    <div className='flex items-center gap-2'>
      <Link to='/login' className='text-sm text-indigo-600'>{t('login')}</Link>
      <Link to='/register' className='text-sm text-indigo-600'>{t('register')}</Link>
    </div>
  );

  function logout(){
    authDispatch.logout();
    navigate('/');
  }

  return (
    <div className='relative'>
      <div className='flex items-center gap-3'>
        {user.role === 'admin' && <Link to='/admin' className='px-2 py-1 bg-gray-200 text-black rounded'>Admin</Link>}
        <button onClick={()=>setOpen(o=>!o)} className='w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center'>
          {user.name ? user.name[0].toUpperCase() : 'U'}
        </button>
      </div>
      {open && (
        <div className='absolute right-0 mt-2 w-64 bg-white rounded shadow p-3 z-40'>
          <div className='font-semibold'>{user.name}</div>
          <div className='text-sm text-gray-600'>{user.email}</div>
          <hr className='my-2' />
          <div className='text-sm font-semibold mb-1'>Recent purchases</div>
          {data.purchases.length===0? <div className='text-sm text-gray-600'>No purchases yet</div> : (
            <div className='space-y-1 max-h-32 overflow-auto'>
              {data.purchases.slice(-5).reverse().map((p,idx)=>(
                <div key={idx} className='text-sm border p-2 rounded'>{p.title || p.name} - ${p.price}</div>
              ))}
            </div>
          )}
          <div className='mt-3 flex gap-2'>
            <button onClick={logout} className='px-3 py-1 bg-red-500 text-white rounded'>{t('logout')}</button>
          </div>
        </div>
      )}
    </div>
  )
}
