import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/Shopcontext'
import { assets } from '../assets/frontend_assets/assets';
import Title from '../Components/Title';
import Productitem from '../Components/Productitem';

function Collection() {
   const {products,search,showsearch,} = useContext(ShopContext)
   const [showfilter,setshowfilter] = useState(false);
   const [filterproducts,setfilterproducts] = useState([])
   const [categories,setcategories] = useState([])
   const [subcategories,setsubcategories] = useState([])
   const [sorttype,setsorttype] = useState('relevent')


  //  men women filtering

   const togglecategorie = (e)=>{
    if(categories.includes(e.target.value)){
      setcategories(prev=>prev.filter(item=>item !== e.target.value))
    }else{
      setcategories(prev=>[...prev,e.target.value])
    }


    // topwear filtering
    
   }
   const togglesubcategorie=(e)=>{
    if(subcategories.includes(e.target.value)){
      setsubcategories(prev=>prev.filter(item=>item !== e.target.value))
    }else{
      setsubcategories(prev=>[...prev,e.target.value])
    }
   }
     

   const applyfilter=()=>{
    let productsCopy = products.slice();
     if(showsearch && search ){
      productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
     }
    
    if(categories.length>0){
      productsCopy = productsCopy.filter(item => categories.includes(item.category));

    }if (subcategories.length > 0) {
  productsCopy = productsCopy.filter(item => subcategories.includes(item.subCategory));
}

    setfilterproducts(productsCopy)
   }


  //  price sort low to high and high to low

   const sortProducts=()=>{
 
    let fpcopy = filterproducts.slice();

    switch(sorttype){
    case 'low-high':
    setfilterproducts(fpcopy.sort((a,b)=>(a.price - b.price)));
    break;

    case 'high-low':
      setfilterproducts(fpcopy.sort((a,b)=>(b.price - a.price)))
    break;

    applyfilter();
    break;

    }
   }


   useEffect(()=>{
    applyfilter();
   },[categories,subcategories ,search,showsearch])

    useEffect(()=>{
      sortProducts();
    },[sorttype])

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
      {/* {filter option} */}
     <div className='min-w-60'>
      <p  onClick={()=>setshowfilter(!showfilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'> FILTERS
        <img className={`h-3 sm:hidden ${showfilter ? 'rotate-90 ' : ''}`} src={assets.dropdown_icon} alt="" />
      </p>
      {/* CATRGORY FILTER */}
      <div className={`border border-gray-300 pl-5 py-3 mt-6${showfilter ? '' : 'hidden'} sm:block`}> 
        <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
        <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
          <p className='flex gap-2'>
            <input type="checkbox" className='w-3' value={'Men'} onChange={togglecategorie}/>Men
          </p>
          <p className='flex gap-2'>
            <input type="checkbox" className='w-3' value={'Women'} onChange={togglecategorie}/>Women
          </p>
          <p className='flex gap-2'>
            <input type="checkbox" className='w-3' value={'Kids'} onChange={togglecategorie}/>Kids
          </p>
        </div>
        {/* subcacategory filter */}
      </div>
       <div className={`border border-gray-300 pl-5 py-3 my-5 ${showfilter ? '' : 'hidden'} sm:block`}> 
        <p className='mb-3 text-sm font-medium'>TYPE</p>
        <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
          <p className='flex gap-2'>
            <input type="checkbox" className='w-3' value={'Topwear'} onChange={togglesubcategorie}/>Topwear
          </p>
          <p className='flex gap-2'>
            <input type="checkbox" className='w-3' value={'Bottomwear'} onChange={togglesubcategorie}/>Bottomwear
          </p>
          <p className='flex gap-2'>
            <input type="checkbox" className='w-3' value={'Winterwear'} onChange={togglesubcategorie}/>Winterwear
          </p>
        </div>
      </div>

      </div>  

       {/*right side  */}
       <div className='flex-1'>

        <div className='flex justify-between text-base sm:text-2xl mb-4'>
         <Title  text1={'ALL'} text2={'COLLECTIONS'}/>
         {/* PRODUCT SORT */}
         <select onChange={(e)=>setsorttype(e.target.value)} className='border-2 border-gray-300 text-sm px-2'>
          <option value="relavent">sort by:relavent</option>
          <option value="low-high">sort by: low to high</option>
          <option value="high-low">sort by: high to low</option>
         </select>
        </div>
        {/* map products */}
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {filterproducts.map((item,index)=>(
            <Productitem  key={index} name={item.name} price={item.price} id={item._id} image={item.image}/>
          ))}

        </div>
       </div>
    </div>
  )
}

export default Collection