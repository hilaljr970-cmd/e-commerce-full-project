import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route,Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Login from './pages/Login'
import Placeorder from './pages/Placeorder'
import Orders from './pages/Orders'
import Navbar from './Components/Navbar'
import Collection from './pages/Collection'
import Footer from './Components/Footer'
import Searchbar from './Components/Searchbar'
  import { ToastContainer, toast } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [count, setCount] = useState(0)

  return (
   <div className='px-4 sm:px-[5vw] md:px-[7vm] lg:px[9vm]'>
    <ToastContainer  />
    <Navbar />
    <Searchbar/>
    <Routes>
       <Route path='/'  element={<Home />}/>
       <Route path='/collection'  element={<Collection/>}/>
       <Route path='/About'  element={<About />}/>
       <Route path='/contact'  element={<Contact/>}/>
       <Route path='/product/:productId'  element={<Product/>}/>
       <Route path='/cart'  element={<Cart/>}/>
       <Route path='/login'  element={<Login/>}/>
       <Route path='/placeorder'  element={<Placeorder/>}/>
       <Route path='/Orders'  element={<Orders />}/>
    </Routes>
    <Footer />
   </div>
  )
}

export default App
