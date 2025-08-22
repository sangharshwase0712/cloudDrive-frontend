import React from 'react'
import Navbar from '../component/Navbar'
import Dashboard from '../component/Dashboard'
import Upload from '../component/Upload'

const UploadPage = () => {
  return (
    <>
    <div className='flex'>
    <Navbar />
    <div className='w-full h-screen '>
    <Dashboard />
    <Upload />
    </div>
    </div>
    </>
  )
}

export default UploadPage