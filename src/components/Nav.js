import "./Nav.css";
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { ShopContext } from "../context/shopContext";
const Nav = () => {
  const { cartItems } = useContext(ShopContext);
  const itemCount = cartItems.reduce((sum, item) => {
    return sum + item.count;
  }, 0);
  return (
    <div>
      <div className="container">
        <a className="logo">DIGHITAL STORE</a>
        <ul className="links">
          <li className="link">
            <Link to="/" className="li">
              SHOP
            </Link>
          </li>
          <li className="link">
            <Link to="/cart" className="li">
              <FontAwesomeIcon icon={faShoppingCart} />
              {itemCount > 0 && <span className="count">{itemCount}</span>}
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};
export default Nav;
