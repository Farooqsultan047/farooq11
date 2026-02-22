import React, { useEffect, useState } from 'react';

function Callonce() {

const [ counter, setCounter ] = useState(0);
useEffect(() => {
console.log("This function is called once on component mount");
}, []); // Empty dependency array ensures this runs only once
  return (
    <div>
      <h1>UseEffect Component</h1>
         <p>Counter: {counter}</p>
      <button onClick={() => setCounter(counter + 1)}>counter {counter}</button>
    </div>
  );
}


export default Callonce;