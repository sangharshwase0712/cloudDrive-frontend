import React from 'react'
import Navbar from '../component/Navbar';
import LoginPage from './LoginPage';
import Dashboard from '../component/Dashboard';
import Profile from '../component/Profile';


const ProfilePage = () => {
    const token = localStorage.getItem('token');

  return (
    <>
    {token ?
      <>
        <div className='flex'>
          <Navbar  />
          <div className='h-screen w-full'>
            <Dashboard />
            <Profile />
          </div>
        </div>
      </>
      :
      <>
        <LoginPage />
      </>
    }
  </>
  )
}

export default ProfilePage