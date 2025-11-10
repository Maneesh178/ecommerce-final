
import React, { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';

const AuthState = createContext();
const AuthDispatch = createContext();

export function AuthProvider({children}){
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')||'null'));
  const [token, setTokenState] = useState(localStorage.getItem('token')||null);

  useEffect(()=>{
    if (token){
      axios.get('/api/me', { headers: { Authorization: 'Bearer ' + token, 'X-Lang': localStorage.getItem('lang')||'en' } })
        .then(res=>{
          setUser(res.data.user);
          localStorage.setItem('user', JSON.stringify(res.data.user));
        })
        .catch(()=> { setUser(null); setTokenState(null); localStorage.removeItem('token'); localStorage.removeItem('user'); });
    }
  }, [token]);

  function saveToken(t){
    setTokenState(t);
    localStorage.setItem('token', t);
  }

  function logout(){
    setUser(null);
    setTokenState(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  return (
    <AuthDispatch.Provider value={{setToken: saveToken, logout, setUser}}>
      <AuthState.Provider value={{user, token}}>
        {children}
      </AuthState.Provider>
    </AuthDispatch.Provider>
  )
}

export function useAuth(){ return useContext(AuthState); }
export function useAuthDispatch(){ return useContext(AuthDispatch); }
