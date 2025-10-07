import React from 'react'
import Hero from '../Components/Hero'
import Content from '../Components/Content'
import Product from '../Components/Product'
import Document from '../Components/Document'
import Header from '../Components/Header'
import Footer from '../Components/Footer'

function Home() {
  return (
    <>
    <Header/>
    <Hero />
    <Content />
    <Product />
    <Document />
    <Footer/>
    </>
  )
}

export default Home