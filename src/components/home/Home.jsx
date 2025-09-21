import React, { useEffect } from 'react'
import { Footer, Header, HomeGuest, HomeUser } from '../index'
import { useSelector, useDispatch } from 'react-redux'
import { getCurrentUser } from '../../redux/authSlice';


function Home() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getCurrentUser());
  }, [dispatch])

  const user = useSelector((state) => state.auth.userData);

  if(!user) {
    return(
      <HomeGuest />
    )
  }
  return(
    <>
      <Header />
        <HomeUser />
      <Footer />
    </>
  )
}

export default Home
