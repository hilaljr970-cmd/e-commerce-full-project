import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/Shopcontext'
import { assets } from '../assets/frontend_assets/assets'
import { useLocation } from 'react-router-dom'

function Searchbar() {
    const {search,setsearch,showsearch,setshowsearch} = useContext(ShopContext) 
    const [visible,setvisible] = useState(false)
    const location = useLocation();

    useEffect(()=>{
    if(location.pathname.includes('collection') ){       //  location for detect current url path
      setvisible(true)
    }else{
      setvisible(false)
    }
    },[location])

  return showsearch && visible ?(   
    <div className='border-t border-b bg-gray-50 text-center'>
        <div className='inline-flex items-center justify-center border border-gray-400 px-5 py-2 my-5 mx-3 rounded-full w-3/4 sm:w-1/2'>
        <input type="text" placeholder='Search' value={search} onChange={(e)=>setsearch(e.target.value)} className='flex-1 outline-none bg-inherit text-sm'/>
        <img src={assets.search_icon} className='w-4' alt="" />
        </div>
        <img onClick={()=>setshowsearch(false)} src={assets.cross_icon} alt="" className='inline w-3 cursor-pointer' />
    </div>
  ): null
}

export default Searchbar