import { useState } from "react";
import PriceCard from "./PriceCard";

const HomeScreen = () => {
  const [price, setPrice] = useState(0);

  return (
    <div>
      <h1>Product Price</h1>
      <PriceCard price={price}/>
      <button onClick={() => setPrice(1200)}>Update Price</button>
    </div>
  );
};

export default HomeScreen;
