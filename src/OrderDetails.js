import React, { useEffect } from "react";

const OrderDetails = ({placeOder, userDetails, cartDetails }) => {


  let price = 1;

  cartDetails?.forEach((item)=>{
    price = price + (item.price*item.quantity)
  })



  return (
    <div className="OrderDetailsContainer">
      <h1>Order Details Summary</h1>
     {userDetails?.name && userDetails?.email && cartDetails?.length && placeOder ?  <>
      <div className="orderDetailsWrapper">
        <h3>customerDetails</h3>
        <p>name:{userDetails.name}</p>
        <p>email:{userDetails.email}</p>
      </div>
      <div className="ItemList">
        <h3>List of Items</h3>
        {cartDetails?.map((item) => {
          return <li>{item.title}</li>;
        })}
        <p>Total Price : {price > 1 ? price.toFixed(2) : 0}$</p>
      </div>
      </> : <h3>
        Pick your favourite one & Enter Your Details Your OrderSummary will be shown here
        </h3>}
      
    </div>
  );
};

export default OrderDetails;
