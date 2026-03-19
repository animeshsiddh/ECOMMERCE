import React, { useEffect, useState } from "react";

const OrderForm = ({
  setPlaceOder,
  cartDetails,
  userDetails,
  setuserDetails,
}) => {
  const [error, setError] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(event.target);
    setPlaceOder(true);
  };

  useEffect(() => {
    if (
      !userDetails ||
      !userDetails.name?.trim() ||
      !userDetails.email?.trim()
    ) {
      setError(true);
    } else {
      setError(false);
    }
  }, [userDetails?.name, userDetails?.email]);

  const handleChange = (event) => {
    setuserDetails((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  return (
    <div className="orderFormContainer">
      <h1>Customer Form Details</h1>
      <form
        onSubmit={(e) => {
          handleSubmit(e);
        }}
      >
        <div className="inputWrapper">
          <label htmlFor="">Name</label>
          <input
            className="input"
            type="text"
            required
            name="name"
            onChange={(e) => handleChange(e)}
          />
        </div>
        <div className="inputWrapper">
          <label htmlFor="">Email</label>
          <input
            className="input"
            type="email"
            required
            name="email"
            onChange={(e) => handleChange(e)}
          />
        </div>
        <div>
          <div className="inputWrapper">
            {error && <h3>Please fill both fields</h3>}
          </div>
        </div>
        {cartDetails?.length ? (
          <button className="btn">Place Order Now</button>
        ) : (
          <span>Add Items than only you can place order</span>
        )}
      </form>
    </div>
  );
};

export default OrderForm;
