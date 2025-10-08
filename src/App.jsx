import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// Components
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Number from './components/Number/Number';
import Footer from './components/Footer/Footer';
import Portfolio from './components/Portfolio/Portfolio';
import Skills from './components/Skills/Skills';



function App() {


  return (
    <>
      <Navbar />
      <Hero />
      <Number />
      <Footer />
      <Portfolio />
      <Skills />  
    </>
  )
}

export default App
