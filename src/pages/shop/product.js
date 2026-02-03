import React, { useContext } from "react";
import "./product.css";
import { ShopContext } from "../../context/shopContext";
const Product = (props) => {
  const { id, productName, productPrice, productImg } = props.data;
  const { cartItems, addToCart, removeFromCart } = useContext(ShopContext);
  const item = cartItems.find((item)=>item.id === id)
  const count = item ? item.count : "";
  const isInCart = cartItems.some((item)=>item.id === id)
  return (
    <div className="product">
      <img src={productImg} alt={productName} />
      <h5>{productName}</h5>
      <p>{productPrice} $</p>
      <button onClick={() => addToCart(id)}>+</button>
      <span>{count}</span>
      {isInCart && <button onClick={() => removeFromCart(id)}>-</button>}
    </div>
  );
};
export default Product;
