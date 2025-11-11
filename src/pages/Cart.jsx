import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/Shopcontext';
import { Link, useNavigate } from 'react-router-dom';
import Title from '../Components/Title';
import { assets } from '../assets/frontend_assets/assets';
import Carttotal from '../Components/Carttotal';

function Cart() {
  const { products, currency, cartitems, updatequantitiy } = useContext(ShopContext);
  const navigate = useNavigate();
  const [cartdata, setcartdata] = useState([]);
  const user = JSON.parse(localStorage.getItem('user'));

  // Prepare cart data from cartitems
  useEffect(() => {
    const tempdata = [];
    for (const productId in cartitems) {
      const sizes = cartitems[productId];
      for (const size in sizes) {
        const quantity = sizes[size];
        if (quantity > 0) {
          tempdata.push({ _id: productId, size, quantity });
        }
      }
    }
    setcartdata(tempdata);
  }, [cartitems]);

  // Push cart items to JSON Server
  const syncCartToDB = async () => {
    if (!user) return alert("Please login");

    for (const item of cartdata) {
      const productData = products.find(p => p._id === item._id);
      if (!productData) continue;

      await fetch("http://localhost:5000/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          productId: productData._id,
          name: productData.name,
          price: productData.price,
          quantity: item.quantity,
          size: item.size,
          image: productData.image
        })
      });
    }
  };
 
  // Place Order
  const placeOrder = async () => {
    if (!user) return alert("Please login");

    // Fetch cart items from DB for this user
    const res = await fetch(`http://localhost:5000/cart?userId=${user.id}`);
    const dbCartItems = await res.json();

    if (dbCartItems.length === 0) return alert("Cart is empty");

    const order = {
      userId: user.id,
      userInfo: { name: user.name, email: user.email, address: user.address },
      items: dbCartItems,
      total: dbCartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
      createdAt: new Date()
    };

    // Push to orders
    await fetch("http://localhost:5000/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order)
    });

    // Delete cart items after placing order
    for (let item of dbCartItems) {
      await fetch(`http://localhost:5000/cart/${item.id}`, { method: "DELETE" });
    }

    alert("Order placed successfully!");
    navigate('/orders'); // Go to Orders page
  };

  return (
    <div className='border-t pt-14'>
      <div className='text-2xl mb-3'>
        <Title text1={'YOUR'} text2={'CART'}/>
      </div>
      <div>
        {cartdata.map((item, index) => {
          const productdata = products.find(p => p._id === item._id);
          if (!productdata) return null;

          return (
            <div key={index} className='py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4'>
              <div className='flex items-start gap-6'>
                <img src={productdata.image[0]} className='w-16 sm:w-20' alt={productdata.name || 'Product'} />
                <div>
                  <p className='text-xs sm:text-lg font-medium'>{productdata.name}</p>
                  <div className='flex items-center gap-5 mt-2'>
                    <p>{currency}{productdata.price}</p>
                    <p className='px-2 sm:px-3 sm:py-1 border bg-slate-50'>{item.size}</p>
                  </div>
                </div>
              </div>
              <input 
                onChange={(e) => {
                  const num = Number(e.target.value) || 0;
                  if (num > 0) updatequantitiy(item._id, num, item.size);
                }} 
                className='border max-w-10 sm:max-w-20 px-1 sm:px-2 py-1' 
                type='number' min={1} defaultValue={item.quantity} 
              />
              <img 
                onClick={() => updatequantitiy(item._id, 0, item.size)} 
                className='w-4 mr-4 sm:w-5 cursor-pointer' 
                src={assets.bin_icon} 
                alt="Remove item" 
              />
            </div>
          );
        })}
      </div>

      <div className='flex justify-end my-20'>
        <div className='w-full sm:w-[450px]'>
          <Carttotal />
          <div className='w-full text-end'>
            <button 
              onClick={async () => { await syncCartToDB(); navigate('/placeorder') }} 
              className='bg-black text-white text-sm my-8 px-8 py-3'
            >
              PROCEED TO CHECKOUT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;