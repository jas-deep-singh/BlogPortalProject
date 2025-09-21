import React, { useEffect } from 'react'
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom'

function AuthLayout({children, authentication = true}) {
    const navigate = useNavigate();
    const status = useSelector((state) => state.auth.status);
    useEffect(() => {
        if(authentication && status !== authentication) {
            navigate('/login');
        }
        else if(!authentication && status !== authentication) {
            navigate('/');
        }
    }, [status, navigate, authentication])
  return (
    <>
      {children}
    </>
  )
}

export default AuthLayout
