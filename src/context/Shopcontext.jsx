import { createContext, useEffect, useState } from "react";
import { toast } from 'react-toastify';
import { products } from "../assets/frontend_assets/assets";
import { useNavigate } from "react-router-dom";



// context created here !!
export const ShopContext = createContext();

const Shopcontextprovider = (props)=>{

    const currency = "$";
    const delivery_fee = 10;
    const [search,setsearch] = useState('')
    const [showsearch,setshowsearch] = useState(false)
    const [cartitems,setcartitems] = useState({});
    const navigate = useNavigate();

    const AddTocart = async (itemId,size) =>{


      
       if(!size){
        toast.error('Select product size');
        return;
       }
        let cartdata = structuredClone(cartitems);

        if(cartdata[itemId]){
            if(cartdata[itemId][size]){
                cartdata[itemId][size] +=1;
            }
            else{
                cartdata[itemId][size] = 1;
            }

        }else{
            cartdata[itemId] = {};
            cartdata[itemId] [size] = 1;
        }
        setcartitems(cartdata)
    }

    useEffect(()=>{
      console.log(cartitems);
      
    },[cartitems])
    
   const getcartcount = () => {
  let totalcount = 0;         // for total number of items
  for (const productId in cartitems) { 
    const sizes = cartitems[productId];
    for (const size in sizes) {
      const qty = sizes[size];
      if (typeof qty === 'number' && qty > 0) totalcount += qty;
    }
  }
  return totalcount;
}

  const updatequantitiy= async (itemId,quantity,size)=>{
        let cartdata = structuredClone(cartitems)
        cartdata[itemId][size] = quantity;
        setcartitems(cartdata)
  }

  // Return the total cart amount (synchronous, defensive)

  const getcartamount = () => {
    let totalAmount = 0;
    for (const productId in cartitems) {
      const product = products.find((p) => p._id === productId);
      if (!product) continue; // skip if product metadata isn't found

      const sizes = cartitems[productId] || {};
      for (const size in sizes) {
        const qty = Number(sizes[size]) || 0;
        if (qty > 0) totalAmount += product.price * qty;   // total price 
      }
    }
    return totalAmount;
  }

  // exprtig vls
                          
    const value = {
        products,currency,delivery_fee,
        search,setsearch,showsearch,setshowsearch,
        cartitems,AddTocart,getcartcount,updatequantitiy,
        getcartamount,navigate  

    }


    return(
       < ShopContext.Provider value={value}>
       {props.children}
       </ShopContext.Provider>
    )
}

export default Shopcontextprovider;