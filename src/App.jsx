import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Addbuses from "./Pages/Addbuses";
import Bookbuses from './Pages/Bookbuses';
import Home from './Pages/Home';
function App() {
  return (
    <Router>
    
      <Routes>
         <Route path="/" element={<Home />} /> 
        <Route path="/addbuses" element={<Addbuses />} />
        <Route path="/bookbuses" element={<Bookbuses />} />
      </Routes>
     
    </Router>
  );
}

export default App;
