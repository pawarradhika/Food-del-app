import React from 'react'
import Navbar from './components/Sidebar/Navbar/Navbar'
import Sidebar from './components/Sidebar/Sidebar'
import {Routes, Route} from 'react-router-dom'
import Add from './pages/Add/Add'
import List from './pages/List/List'
import Orders from './pages/Orders/Orders'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {

const url ="http://localhost:4000"


return (
    <div>
      <ToastContainer />
      <Navbar/>
      <hr/>
      <div className="app-content">
        <Sidebar/>
        <Routes>
<<<<<<< HEAD
<Route path='/' element={<Add url={url}/>}/>
=======
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
<Route path='/add' element={<Add url={url}/>}/>
<Route path='/list' element={<List url={url}/>}/>
<Route path='/orders' element={<Orders url={url}/>}/>
        </Routes>
      </div>
    </div>
  )
}

export default App
