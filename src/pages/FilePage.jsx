import React from 'react'
import Navbar from '../component/Navbar'
import Dashboard from '../component/Dashboard'
import Filehome from '../component/Filehome';


const FilesPage = () => {
  return (
    <>
    <div className='flex'>
    <Navbar  />
    <div className='h-screen w-full'>
      <Dashboard />
      <Filehome />
    </div>
  </div>
</>

  )
}

export default FilesPage