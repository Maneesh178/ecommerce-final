
import React, { useState } from 'react'
import axios from 'axios'
import { useAuthDispatch } from '../store/auth'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Register(){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const auth = useAuthDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();

  function submit(e){
    e.preventDefault();
    axios.post('/api/auth/register', {name, email, password}, { headers: { 'X-Lang': localStorage.getItem('lang')||'en' }})
      .then(res=>{
        if (res.data.token){
          auth.setToken(res.data.token);
          localStorage.setItem('user', JSON.stringify(res.data.user));
          window.appToast(t('register_success'));
          navigate('/');
        }
      }).catch(()=> window.appToast('Register failed'));
  }

  return (
    <div className='max-w-md mx-auto bg-white p-6 rounded shadow'>
      <h2 className='text-xl font-bold mb-4'>{t('register')}</h2>
      <form onSubmit={submit} className='space-y-3'>
        <div>
          <label className='block text-sm'>{t('name')}</label>
          <input className='w-full border px-2 py-1' value={name} onChange={e=>setName(e.target.value)} />
        </div>
        <div>
          <label className='block text-sm'>{t('email')}</label>
          <input className='w-full border px-2 py-1' value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label className='block text-sm'>{t('password')}</label>
          <input type='password' className='w-full border px-2 py-1' value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <div>
          <button className='px-4 py-2 bg-indigo-600 text-white rounded'>{t('register')}</button>
        </div>
      </form>
    </div>
  )
}
