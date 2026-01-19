import { Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import './App.css';
import Inici from './components/Inici';
import Navbar from './components/Navbar';
import Galeria from './components/Galeria';
import Contacta from './components/Contacta'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Inici/>}/>
        <Route path="/galeria" element={<Galeria/>}/>
        <Route path="/contacta" element={<Contacta/>}/>
      </Routes>
    </div>
  )
}

export default App
