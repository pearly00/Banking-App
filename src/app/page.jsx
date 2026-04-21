import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Feature from './components/Feature'
import Article from './components/Article'
import Footer from './components/Footer'

function page() {
  return (
    <div>
        <Navbar />
        <Hero />
        <Feature />
        <Article />
        <Footer />
    </div>
  )
}

export default page