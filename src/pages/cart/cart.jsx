import React, { useContext } from "react";
import PRODUCTS from "../../data/products.js"
import { ShopContext } from "../../context/shopContext";
import Product from "../shop/product";
import "./cart.css"
const Cart = () => {
  const {cartItems} = useContext(ShopContext)
  return <React.Fragment>
    <h1 className="title">Your Cart Items</h1>
    <div className="cart">
      {PRODUCTS.map((product)=>{
        if(cartItems.some((item)=>item.id===product.id && item.count>0)){
          return <Product data={product}/>
        }
      })}
    </div>
  </React.Fragment>;
};
export default Cart;
