import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/Shopcontext';
import { assets, products } from '../assets/frontend_assets/assets';
import Relatedproducts from '../Components/Relatedproducts';

function Product() {
  const { productId } = useParams();
  const { products,currency,AddTocart} = useContext(ShopContext);
  const [productdata, setproductdata] = useState(false)
  const [image, setimage] = useState('')
  const [size,setsize] = useState('')
  const fetchproductdata = async () => {
    if (!products || !products.length) {
      console.log('Products not loaded yet');
      return;
    }

    const product = products.find((item) => item._id === productId);
    if (product) {
      setproductdata(product);
      setimage(product.image?.[0] || '');
  
    } else {
      console.log('Product not found for id', productId);
    }
  }
  useEffect(() => {
    fetchproductdata();
  }, [productId, products])


  return productdata ? (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
      {/* product data */}
    <div className='flex gap-12 sm:gap-12  flex-col sm:flex-row'>
     {/* product image */}
     <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
      <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
        {
          productdata.image?.map((item, index) => (
            <img
              src={item}
              key={index}
              className='w-[24%] sm:w-full sm:mb-3 shrink-0 cursor-pointer' 
              onClick={() => setimage(item)}
              alt={`Product image ${index + 1}`}
            />
          ))
        }

      </div>
      <div className='w-full sm:w-[80%]'>
        <img src={image} className='w-full h-auto object-cover' alt={productdata.name || 'Product image'} />
      </div>

     </div>

     {/* product info */}
     <div className='flex-1'>
      <h1 className='font-medium text-2xl mt-2'>{productdata.name}</h1>
      <div className='flex items-center gap-1 mt-2'>
        <img src={assets.star_icon} alt="" className="w-3 5" />
        <img src={assets.star_icon} alt="" className="w-3 5" />
        <img src={assets.star_icon} alt="" className="w-3 5" />
        <img src={assets.star_icon} alt="" className="w-3 5" />
        <img src={assets.star_dull_icon} alt="" className="w-3 5" />
        <p className='pl-2'>(122)</p>

      </div>
      <p className='mt-5 text-3xl'>{currency}{productdata.price}</p>
      <p className='mt-5 text-gray-500 md:w-4/5'>{productdata.description}</p>
      <div className='flex flex-col gap-4 my-8'>
        <p>Select Size</p>
        <div className='flex gap-2'>
          {productdata.sizes.map((item,index)=>(
            <button onClick={()=>setsize(item)} className={`border py-2 px-4 bg-gray-100 ${item === size ? 'border-red-500 ' : ''}`} key={index}>{item}</button>
          ))}
        </div>
      </div>
      <button onClick={()=>AddTocart(productdata._id,size)} className='bg-black text-white px-8 py-3 text-sm active:bg-gray-700'>Add To Cart</button>
      <hr className='mt-8 sm:w-4/5' />
      <div className='text-sm text-gray-500 mt-5  flex  flex-col gap-1'>
        <p>100% orginal prouct</p>
        <p>Cash on delivery available on this product </p>
        <p>Easy return and exchange policy within 7 days.</p>
      </div>
     </div>
      </div>
      {/* description and review section  */}
      <div className='mt-20'>
        <div className='flex'> 
          <b className='border  px-5 py-3 text-sm'>Description</b>
          <p className='border px-5 py-3 text-sm'>Reviews(122)</p>
       
        </div>
        
        <div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500'>
        </div>
      </div>

      {/* diplay related products */}

      <Relatedproducts  categories={productdata.categories} subcategories={productdata.subcategories}/>

    </div>
  ) : <div className='opacity-0'></div>


}

export default Product