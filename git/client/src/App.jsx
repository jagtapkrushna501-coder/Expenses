
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Create from './pages/Create'
import Update from './pages/Update'

import Navbar from './components/Navbar'

import Read from './pages/Read'

function App() {
  

  return (
    <>
      <BrowserRouter>
      <Navbar/>
      <Routes>
      <Route path='/' element={<Read/>}/>
       <Route path='/add' element={<Create/>}/>
        <Route path='/edit' element={<Update/>}/>
         <Route path='*' element={<h4>404 Not found</h4>}/>



      </Routes>
      
      
      
      
      
      </BrowserRouter>
    </>
  )
}

export default App
