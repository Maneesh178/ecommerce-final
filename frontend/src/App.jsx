
import React, { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Product from './pages/Product'
import CartPage from './pages/CartPage'
import Login from './pages/Login'
import Register from './pages/Register'
import AdminPanel from './pages/AdminPanel'
import { CartProvider } from './store/cart'
import { AuthProvider } from './store/auth'
import LanguageSelectorModal from './components/LanguageSelector'
import ProfileMenu from './components/ProfileMenu'
import Toast from './components/Toast'
import { useTranslation } from 'react-i18next'

function Header(){
  const { t } = useTranslation();
  return (
    <header className='flex items-center justify-between p-4 bg-white shadow'>
      <Link to='/' className='text-xl font-bold'>{t('app_title')}</Link>
      <div className='flex items-center gap-4'>
        <Link to='/cart' className='px-3 py-1 bg-indigo-600 text-white rounded'>{t('cart')}</Link>
        <ProfileMenu />
      </div>
    </header>
  )
}

export default function App(){
  const [showLang, setShowLang] = useState(!localStorage.getItem('lang'));
  return (
    <AuthProvider>
      <CartProvider>
        <div className='min-h-screen bg-gray-50'>
          <Header />
          <main className='p-4'>
            <Routes>
              <Route path='/' element={<Home/>} />
              <Route path='/product/:id' element={<Product/>} />
              <Route path='/cart' element={<CartPage/>} />
              <Route path='/login' element={<Login/>} />
              <Route path='/register' element={<Register/>} />
              <Route path='/admin' element={<AdminPanel/>} />
            </Routes>
          </main>
          {showLang && <LanguageSelectorModal onClose={()=>setShowLang(false)} />}
          <Toast />
        </div>
      </CartProvider>
    </AuthProvider>
  )
}
