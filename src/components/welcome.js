import React, { useState } from "react";


function Counter() {
  // Declare a state variable called "count"
  const [count, setCount] = useState(0);

  // Function to handle button click
  const increaseCount = () => {
    setCount(count + 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Simple Counter</h2>
      <p>Current Count: {count}</p>
      <button onClick={increaseCount}>Increment</button>
    </div>
  );
}

export default Counter;
