import React from 'react';

import { Routes, Route } from 'react-router-dom';
import { myContext } from './pages/context';
import Header from './components/header';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminPage from './pages/admin';
import { useState } from 'react';


import './App.css';

function App() {
  const[email, setEmail] = useState([])
  const[password, setPassword] = useState([])
  
  const[login,setLogin]=useState([])
  const Values = {login, setLogin, email, setEmail, password, setPassword}
 

  return (
    <div>
      <Header/>
      
      <myContext.Provider value={Values}>
      <Routes>
        <Route  path="/" element={<Home/>} />
        <Route  path="/Cart" element={<Cart/>} />
        <Route path="/Login" element={<Login/>} />
        <Route path="/Register" element={<Register/>} />
        <Route path="/admin" element={<AdminPage/>} />
        

      </Routes>
      </myContext.Provider>
     
      
    </div>
  );
}

export default App;
