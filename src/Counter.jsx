import { useState } from "react"

function Counter() {
    const [count, setCount] = useState(12);
  return (
    <div>
      <h1>Counter Component</h1>
      <p>Count: {count}</p>
    <button onClick={()=>setCount(count-1)}>Incerment</button>
    </div>
  )
}

export default Counter;