import "./App.css";
import { Link } from "react-router-dom";
import ShoppingProduct from "./ShoppingProduct";
import { useEffect, useState } from "react";
import Cart from "./Cart";
import OrderForm from "./OrderForm";
import OrderDetails from "./OrderDetails";
function App() {
  const [cartDetails, setCartDetails] = useState([]);
  const [userDetails, setuserDetails] = useState({ name: "", email: "" });
  const [placeOder, setPlaceOder] = useState(false);

  useEffect(() => {
    if (!cartDetails?.length) {
      setPlaceOder(false);
    }
  }, [cartDetails]);

  return (
    <div className="App">
      <header className="header">
        <h1>Amazon E -Commerce</h1>
      </header>
      <nav className="navWrapper">
        <Link className="linkTab" to="/">
          All Products
        </Link>
        <Link className="linkTab" to="/cart">
          My Cart({cartDetails?.length})
        </Link>
      </nav>

      <ShoppingProduct
        setCartDetails={setCartDetails}
        cartDetails={cartDetails}
      />

      <Cart setCartDetails={setCartDetails} cartDetails={cartDetails} />

      <OrderForm
        setPlaceOder={setPlaceOder}
        cartDetails={cartDetails}
        userDetails={userDetails}
        setuserDetails={setuserDetails}
      />

      <OrderDetails
        placeOder={placeOder}
        userDetails={userDetails}
        cartDetails={cartDetails}
      />
    </div>
  );
}

export default App;
