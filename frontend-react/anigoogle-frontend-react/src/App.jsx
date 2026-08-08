import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Home } from './pages/Home'
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom';
import { UnderratedAnime } from './pages/UnderratedAnime';

function App() {

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/underrated" element={<UnderratedAnime />} />
      </Routes>
      </BrowserRouter>
      
    </>
  )
}

export default App
