import React from 'react';
import './App.css';
import Home from './Components/Home';

import { BrowserRouter, Routes, Route } from "react-router-dom";
import BookCard from "./Components/BookCard";
import BookInfo from "./Components/BookInfo";

import { useState } from 'react';
import About from './Components/About';
import Chatbot from './Components/Chatbot';
import Login from './Components/Login';
import Signup from './Components/Signup';
function App() {
  return (
<BrowserRouter>

<div className='App'>

  
      
       <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About/>} />
        <Route path="/books" element={<BookCard />} />
        <Route path="/book/:id" element={<BookInfo />} />
        <Route path="/chatbot" element={<Chatbot />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

      </Routes>
      
      
      
      
     
    

    

     






</div>
</BrowserRouter>


 );
}

export default App;

