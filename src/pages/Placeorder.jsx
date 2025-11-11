import React, { useState } from 'react';
import Title from '../Components/Title';
import Carttotal from '../Components/Carttotal';
import { assets } from '../assets/frontend_assets/assets';
import { useNavigate } from 'react-router-dom';

function Placeorder() {
  const [method, setmethod] = useState('cod');
  const navigate = useNavigate();

  // Form state
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    country: '',
    phone: ''
  });

  const user = JSON.parse(localStorage.getItem('user'));

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const placeOrder = async () => {
    if (!user) return alert("Please login");

    // 1. Fetch cart items for this user
    const res = await fetch(`http://localhost:5000/cart?userId=${user.id}`);
    const cartItems = await res.json();
    if (cartItems.length === 0) return alert("Cart is empty");

    // 2. Prepare order object
    const order = {
      userId: user.id,
      userInfo: {
        ...form,
        name: `${form.firstName} ${form.lastName}`,
        email: form.email,
        address: `${form.street}, ${form.city}, ${form.state}, ${form.pincode}, ${form.country}`,
        phone: form.phone
      },
      items: cartItems.map(item => ({
        productId: item.productId,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        size: item.size,
        image: item.image[0]
      })),
      total: cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
      method,
      status: 'Processing',
      createdAt: new Date().toISOString()
    };

    // 3. Push order to /orders
    await fetch("http://localhost:5000/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order)
    });

    // 4. Delete items from /cart
    for (let item of cartItems) {
      await fetch(`http://localhost:5000/cart/${item.id}`, { method: 'DELETE' });
    }

    alert("Order placed successfully!");
    navigate('/orders');
  };

  return (
    <div className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh]'>
      <div className='flex flex-col gap-4 w-full sm:max-w-[480px]'>
        <div className='text-xl sm:text-2xl my-3'>
          <Title text1={'DELIVERY'} text2={'INFORMATION'} />
        </div>
        <div className='flex gap-3'>
          <input name='firstName' onChange={handleChange} className='border rounded py-1.5 px-3.5 w-full' placeholder='First name' />
          <input name='lastName' onChange={handleChange} className='border rounded py-1.5 px-3.5 w-full' placeholder='Last name' />
        </div>
        <input name='email' onChange={handleChange} className='border rounded py-1.5 px-3.5 w-full' placeholder='E-mail address' />
        <input name='street' onChange={handleChange} className='border rounded py-1.5 px-3.5 w-full' placeholder='Street' />
        <div className='flex gap-3'>
          <input name='city' onChange={handleChange} className='border rounded py-1.5 px-3.5 w-full' placeholder='City' />
          <input name='state' onChange={handleChange} className='border rounded py-1.5 px-3.5 w-full' placeholder='State' />
        </div>
        <div className='flex gap-3'>
          <input name='pincode' onChange={handleChange} className='border rounded py-1.5 px-3.5 w-full' placeholder='Pincode' />
          <input name='country' onChange={handleChange} className='border rounded py-1.5 px-3.5 w-full' placeholder='Country' />
        </div>
        <input name='phone' onChange={handleChange} className='border rounded py-1.5 px-3.5 w-full' placeholder='Phone' />
      </div>

      <div className='mt-8 min-w-80'>
        <Carttotal />

        <div className='mt-12'>
          <Title text1={'PAYMENT'} text2={'METHOD'} />
          <div className='flex gap-3 flex-col lg:flex-row'>
            <div onClick={() => setmethod('stripe')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'stripe' ? 'bg-green-400' : ''}`}></p>
              <img className='h-5' src={assets.stripe_logo} alt="" />
            </div>
            <div onClick={() => setmethod('razorpay')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'razorpay' ? 'bg-green-400' : ''}`}></p>
              <img className='h-5' src={assets.razorpay_logo} alt="" />
            </div>
            <div onClick={() => setmethod('cod')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'cod' ? 'bg-green-400' : ''}`}></p>
              <p className='text-gray-500 text-sm font-medium mx-4'>CASH ON DELIVERY</p>
            </div>
          </div>

          <div className='w-full text-end mt-8'>
            <button onClick={placeOrder} className='bg-black text-white px-16 py-3 text-sm'>
              PLACE ORDER
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Placeorder;
