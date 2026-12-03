import { useEffect, useState } from "react";

const CounterComp = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("----------------useEffect--------------");
    console.log("count :  ", count);
    setCount(1);
    setCount(1);
    setCount(1);
  }, [count]);

  const handleCounter = () => {
    setCount((count) => count + 5);
    console.log("handleCounter :  ", count);
  };

  return (
    <>
      <h3>Count: {count}</h3>

      <button onClick={handleCounter}>Add</button>
    </>
  );
};

export default CounterComp;
