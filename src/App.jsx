import React from 'react'
import LoginPage from './pages/LoginPage.jsx'
import { Routes, Route, BrowserRouter} from 'react-router-dom'
import Register from './component/Register.jsx'
import HomePage from './pages/HomePage.jsx'
import UploadPage from './pages/UploadPage.jsx'
import FilesPage from './pages/FilePage.jsx'
import ProfilePage from './pages/ProfilePage.jsx';
import { SearchProvider  } from "./component/SearchContext";
import { AuthProvider } from "./component/AuthContext.jsx";

const App = () => {
  return (
    <BrowserRouter>
     <AuthProvider> 
      <SearchProvider>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/login' element={<LoginPage />} /> 
        <Route path='/register' element={<Register />} />
        <Route path='/upload' element={<UploadPage />} />
        <Route path='/files' element={<FilesPage />} />
        <Route path='/profile' element={<ProfilePage />} />

      </Routes>
      </SearchProvider>
      </AuthProvider>
      </BrowserRouter>
  )
}

export default App