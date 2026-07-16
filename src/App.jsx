
import './App.css'
import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
// import Header from './component/landingPage/header'
import RechargeHomePage from './component/landingPage/Home'
// import Footer from './component/landingPage/footer'
import Loginpage from './component/landingPage/login'
import Dashboard from './component/dashboard'

function App() {

  return (
    <>
      <BrowserRouter>
        {/* <Header /> */}
        <Routes>
          <Route path='/' element={<RechargeHomePage />} />
          <Route path='/login' element={<Loginpage />} />
          <Route path='/dashboard' element={<Dashboard />} />
        </Routes>
        {/* <Footer /> */}
      </BrowserRouter>
    </>
  )
}

export default App
