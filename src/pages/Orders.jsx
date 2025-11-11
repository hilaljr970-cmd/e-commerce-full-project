import React, { useEffect, useState } from 'react';
import Title from '../Components/Title';

function Orders() {
  const [orders, setOrders] = useState([]);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;
      const res = await fetch(`http://localhost:5000/orders?userId=${user.id}`);
      const data = await res.json();
      setOrders(data);
    };
    fetchOrders();
  }, [user]);

  return (
    <div className='border-t pt-16'>
      <div className='text-2xl'>
        <Title text1={'MY'} text2={'ORDERS'} />
      </div>

      <div>
        {orders.length === 0 ? (
          <p className="text-gray-500 mt-6">You haven’t placed any orders yet.</p>
        ) : (
          orders.map((order, idx) => (
            <div key={idx}>
              {order.items.map((item, index) => (
                <div key={index} className='py-4 border-t border-b text-gray-700 flex flex-col md:flex-row md:items-center md:justify-between'>
                  <div className='flex items-start gap-6 text-sm'>
                    <img className='w-16 sm:w-20' src={item.image} alt={item.name} />
                    <div>
                      <p className='sm:text-base font-medium'>{item.name}</p>
                      <div className='flex items-center gap-3 mt-2 text-base text-gray'>
                        <p className='text-lg'>₹{item.price}</p>
                        <p>Quantity : {item.quantity}</p>
                        <p>Size : {item.size}</p>
                      </div>
                      <p className='mt-2'>Date : <span className='text-gray-400'>{new Date(order.createdAt).toLocaleDateString()}</span></p>
                    </div>
                  </div>
                  <div className='md:w-1/2 flex justify-between'>
                    <div className='flex items-center gap-2'>
                      <p className='min-w-2 h-2 rounded-full bg-green-500'></p>
                      <p className='text-sm md:text-base'>{order.status}</p>
                    </div>
                    <button className='border px-4 py-2 text-sm font-medium rounded-sm'>Track order</button>
                  </div>
                </div>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Orders;
