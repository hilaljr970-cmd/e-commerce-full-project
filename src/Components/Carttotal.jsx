import React, { useContext } from 'react'
import { ShopContext } from '../context/Shopcontext'
import Title from './Title'

function Carttotal() {
    const {currency,delivery_fee,getcartamount} = useContext(ShopContext)
  return (
    <div className='w-full'>
        <div className='text-2xl'>
            <Title text1={'CART'} text2={'TOTALS'}/>
        </div>
        <div className='flex flex-col gap-2 mt-2 text-sm'>

            <div className='flex justify-between'>
                <p>Subtotal</p>
                <p>{currency}{getcartamount() || 0}.00</p>
            </div>
            <hr />
            <div className='flex justify-between'>
                <p>Shipping fee</p>
                <p>{currency}{getcartamount() > 0 ? delivery_fee : 0}.00</p>
            </div>
            <hr />
            <div className='flex justify-between'>
                <b>Total</b>
                <b>{currency}{getcartamount() > 0 ? getcartamount() + delivery_fee : 0}.00</b>
            </div>
        </div>

    </div>
  )
}

export default Carttotal