import React, { useState } from 'react';

const QuantityCounter = () => {
  const [quantity, setQuantity] = useState(1);

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  return (
    <div>
      <p>Quantity: {quantity}</p>
      <button onClick={increaseQuantity}>Increase Quantity</button>
    </div>
  );
};

export default QuantityCounter;
