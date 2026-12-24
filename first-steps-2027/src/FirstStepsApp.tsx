import { ItemCounter } from './shopping-cart/ItemCounter.tsx';

export function FistStepsApp() {

  return (
    <>
      <h1>Hello React</h1>
      <p>Hello Emmanuel</p>
      <h3>Counter</h3>
      <ItemCounter item="Apple" price={2} />
      <ItemCounter item="Banana" price={1.5} />
    </>
  )
}