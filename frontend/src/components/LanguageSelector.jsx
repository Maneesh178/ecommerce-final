
import React from 'react'
import { useTranslation } from 'react-i18next'

export default function LanguageSelector({onClose}){
  const { i18n, t } = useTranslation();
  function setLang(l){
    i18n.changeLanguage(l);
    localStorage.setItem('lang', l);
    if (onClose) onClose();
  }
  return (
    <div className='fixed inset-0 bg-black/40 flex items-center justify-center'>
      <div className='bg-white p-6 rounded shadow w-80'>
        <h2 className='text-lg font-bold mb-4'>{t('select_language')}</h2>
        <div className='flex flex-col gap-2'>
          <button className='py-2 rounded border' onClick={()=>setLang('en')}>English</button>
          <button className='py-2 rounded border' onClick={()=>setLang('hi')}>हिन्दी</button>
          <button className='py-2 rounded border' onClick={()=>setLang('es')}>Español</button>
        </div>
      </div>
    </div>
  )
}
