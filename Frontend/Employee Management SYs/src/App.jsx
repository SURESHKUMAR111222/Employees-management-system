import { useState } from 'react'
import './App.css'
import Register from './components/register'
import Header from './components/Header'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Employee from './components/Employee'

function App() {

  return (
    <div className="background-wrapper">
    <>
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path='/' element = {<Register/>}></Route>
      <Route path='/employees' element ={<Register/>}></Route>
      <Route path='/add-employee' element = {<Employee/>}></Route>
      <Route path='/update-employee/:id' element={<Employee/>}></Route>
      </Routes>
    </BrowserRouter>
    </>
    </div>
  )
}
export default App
