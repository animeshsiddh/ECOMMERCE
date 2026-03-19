import React, { useEffect, useState } from "react";

const ShoppingProduct = ({setCartDetails,cartDetails}) => {
  const [productData, setProductData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPrductData = async () => {
      try {
        setLoading(true);
        const product = await fetch("https://fakestoreapi.com/products");

        const productDetails = await product.json();
        setLoading(false);
        setProductData(productDetails);
      } catch (error) {
        console.log("error", error);
      }
    };

    fetchPrductData();
  }, []);


const handleCartDetails = (product) => {
  setCartDetails((prev) => {
    const existingItem = prev.find((item) => item.id === product.id);

    if (existingItem) {
      return prev.map((item) =>
        item.id === product.id 
          ? { ...item, quantity: (item.quantity || 1) + 1 } 
          : item
      );
    }

    return [...prev, { ...product, quantity: 1 }];
  });
};


  console.log(productData, loading);

  return (
    
    <div className="productListWrapper">
      {loading ? (
        <div className="loadingWrapper">
          <h1>Ready for Shopping</h1>
        </div>
      ) : (
        productData?.map((item) => {
          return (
            <div className="cartContainer">
              <h3>{item.title}</h3>
              <img className="productImg" src={item.image} alt="productImage" />
              <div className="productDetails">
                <span>price:{item.price}</span>
                <button onClick={()=>handleCartDetails(item)}>Add to Cart</button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default ShoppingProduct;
