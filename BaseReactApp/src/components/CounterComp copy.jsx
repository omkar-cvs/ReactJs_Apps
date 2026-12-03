import { useEffect, useState } from "react";

const CounterComp = () => {
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);
  useEffect(() => {
    console.log("----------------useEffect--------------");
    console.log("count :  ", count);
    console.log("total :  ", total);
    setCount(1);
    setCount(1);
    setCount(1);
    setTotal((total) => total + 1);
  }, [count]);

  const handleCounter = () => {
    setCount((count) => count + 5);
    console.log("handleCounter :  ", count);
  };

  const handleTotal = () => {
    setTotal((total) => total + 1);
    console.log("handleTotal :  ", total);
  };
  return (
    <>
      <h3>Count: {count}</h3>
      <h3>Total : {total}</h3>
      <button onClick={handleCounter}>Add</button>
      <button onClick={handleTotal}>Add 1 in total</button>
    </>
  );
};

export default CounterComp;
