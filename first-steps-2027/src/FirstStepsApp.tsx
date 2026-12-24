import { ItemCounter } from './shopping-cart/ItemCounter.tsx';

interface ItemCArtI {
  name: string;
  price: number;
  quantity: number;
  total?: number;
}

const itemsCars: ItemCArtI[] = [
  { name: "Apple", price: 2, quantity: 1 },
  { name: "Banana", price: 1.5, quantity: 1 }
];

export function FirstStepsApp() {

  return (
    <>
      <h1>Hello React</h1>
      <p>Hello Emmanuel</p>
      <h3>Counter</h3>
      {itemsCars.map( ({name, price}) => (
        <ItemCounter key={name} title={name} price={price} />
      ))}
    </>
  )
}