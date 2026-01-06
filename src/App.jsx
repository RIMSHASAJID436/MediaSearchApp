import React from 'react'
import axios from 'axios'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CollectionPage from './pages/CollectionPage'
import Navbar from './components/Navbar'
  import { ToastContainer } from 'react-toastify';


const App = () => {
  function getPhotos() {
    fetchPhotos()
  }
  return (
    <div className='min-h-screen w-full text-white bg-gray-950'>
<Navbar />
    <Routes>
      <Route path='/'  element={<HomePage />}/>
      <Route path='/collection'  element={<CollectionPage />}/>
    </Routes>  
            <ToastContainer />


    </div>
  )
}

export default App