import React from 'react'
import Hero from '../Components/Hero'
import Latestcollection from '../Components/Latestcollection'
import Bestseller from '../Components/Bestseller'
import Ourpolicy from '../Components/Ourpolicy'
import Newsletterbox from '../Components/Newsletterbox'

function Home() {
  return (
    <div>

        <Hero/>
        <Latestcollection />
        <Bestseller />
        <Ourpolicy />
        <Newsletterbox />
    </div>
  )
}

export default Home 