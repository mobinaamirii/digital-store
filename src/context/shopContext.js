import { createContext, useState } from "react";

export const ShopContext = createContext(null);
export const ShopContextProvider = (props) => {
  const [cartItems, setCartItem] = useState([]);

  const addToCart = (itemId) => {
    setCartItem((prev) => {
      const exist = prev.find((item) => item.id === itemId);
      if (!exist) return [...prev, { id: itemId, count: 1 }];
      return prev.map((item) => {
        return item.id === itemId ? { ...item, count: item.count + 1 } : item;
      });
    });
  };
  const removeFromCart = (itemId) => {
  setCartItem((prev) =>
    prev
      .map((item) =>
        item.id === itemId ? { ...item, count: item.count - 1 } : item
      )
      .filter((item) => item.count > 0)
  );
};

  const contextValue = { cartItems, addToCart, removeFromCart };
  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};
