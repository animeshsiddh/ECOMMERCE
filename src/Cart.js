import React from "react";

const Cart = ({ setCartDetails, cartDetails }) => {

const handleRemoveCart = (cartItem) => {
  setCartDetails((prev) => {
    return prev.reduce((acc, item) => {
      if (item.id === cartItem.id) {
        if (item.quantity > 1) {
          acc.push({ ...item, quantity: item.quantity - 1 });
        }
      } else {
        acc.push(item);
      }
      return acc;
    }, []);
  });
};

  return (
    <div className="cartBox">
      <h1>My Carts Section</h1>
      {!cartDetails?.length && <h3>Add Your Products Here</h3>}
     {!!cartDetails?.length && <div className="CartWrapperContainer">
        {cartDetails?.map((item) => {
          return (
            <div className="cartContainer">
              <h3>{item.title}</h3>
              <h3>quantity : {item.quantity}</h3>
              <img className="productImg" src={item.image} alt="productImage" />
              <div className="productDetails">
                <span>price:{item.price}</span>
                <button onClick={() => handleRemoveCart(item)}>
                  Remove From Cart
                </button>
              </div>
            </div>
          );
        })}
      </div>}
    </div>
  );
};

export default Cart;
