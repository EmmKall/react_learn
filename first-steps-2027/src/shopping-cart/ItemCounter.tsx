import { useState } from "react";
export function ItemCounter({item, price}: {item: string, price: number}) {
    
 
    const [count, setCount] = useState(0);

    return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
      <p>{item} - ${price}</p>
      <p>Total: ${count * price}</p>
      <button onClick={() => setCount(count - 1)}>-</button>
      <span>{count}</span>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  )
}