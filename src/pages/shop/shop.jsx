import React from "react";
import PRODUCTS from "../../data/products"
import Product from "./product";
import "./product.css";
const Shop = () => {
  return <React.Fragment>
    <h1 className="title">shop</h1>
    <div className="product-con">{PRODUCTS.map((productData)=><Product key={productData.id} data={productData}/>)}</div>
  </React.Fragment>;
};
export default Shop;
