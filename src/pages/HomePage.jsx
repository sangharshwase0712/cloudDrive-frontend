import React from 'react';
import Navbar from '../component/Navbar';
import LoginPage from './LoginPage';
import Dashboard from '../component/Dashboard';
import Home from '../component/Home';

const HomePage = () => {
  const token = localStorage.getItem('token');

  return (
    <>
      {token ?
        <>
          <div className='flex'>
            <Navbar  />
            <div className='h-screen w-full'>
              <Dashboard />
              <Home />
            </div>
          </div>
        </>
        :
        <>
          <LoginPage />
        </>
      }
    </>
  );
};

export default HomePage;
