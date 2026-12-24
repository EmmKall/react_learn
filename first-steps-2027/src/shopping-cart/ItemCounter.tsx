import { useState } from "react";

// import './ItemCounter.css';
import style from './ItemCounter.module.css';
// Update the prop name to match the usage in FirstStepsApp.tsx
export interface ItemCounterProps {
    title: string;
    price: number;
}

export function ItemCounter({title, price}: ItemCounterProps) {
 
    const [count, setCount] = useState(1);

    const handleClick = (isIncrease: boolean) => {
      if (!isIncrease && count === 0) return;
      setCount(isIncrease ? count + 1 : count - 1);
    }

    return (
    <div className={style.itemCounter} /* style={{ padding: '20px', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px' }} */>
      <p>{title} - ${price}</p>
      <p>Total: ${count * price}</p>
      <button onClick={() => handleClick(false)}>-</button>
      <span className={style['item-quantity']} style={{
        color: count === 1 ? 'red' : 'black'
      }}>{count}</span>
      <button onClick={() => handleClick(true)}>+</button>
    </div>
  )
}