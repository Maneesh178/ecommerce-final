
import React, { useEffect, useState } from 'react';

const ToastContext = React.createContext();

export function useToast(){
  return React.useContext(ToastContext);
}

export default function Toast(){ 
  const [toasts, setToasts] = useState([]);
  useEffect(()=>{
    window.appToast = (msg)=> {
      setToasts(t => [...t, {id: Date.now(), msg}]);
      setTimeout(()=> setToasts(t => t.slice(1)), 3000);
    }
  },[]);
  return (
    <ToastContext.Provider value={{}}>
      <div className='fixed right-4 bottom-4 space-y-2 z-50'>
        {toasts.map(t=>(
          <div key={t.id} className='bg-black text-white px-4 py-2 rounded shadow'>{t.msg}</div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
