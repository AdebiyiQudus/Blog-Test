// SlowComponent is designed to make rendering slow. Its purpose is to help you understand how React re-renders components and how to optimize performance.
// SlowComponent is a component that generates 100,000 array / elements and creates an HTML list item (li) for each word in a list of 100,000 words.
import { useState } from "react";

// SlowComponent create an array with 100,000 words(elements) and renders them in a list. 
function SlowComponent() {
  // If this is too slow on your machine, reduce the `length`
  const words = Array.from({ length: 100_000 }, () => "WORD");
  return (
    <ul>
      {words.map((word, i) => (
        <li key={i}>
          {i}: {word}
        </li>
      ))}
    </ul>
  );
}

function Counter({children}) {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h1>Slow counter?!?</h1>
      <button onClick={() => 
        setCount((c) => c + 1)}>Increase: {count}</button>
      {children}
    </div>
  );
}

export default function Test() {
  // const [count, setCount] = useState(0);
  // return (
  //   <div>
  //     <h1>Slow counter?!?</h1>
  //     <button onClick={() => 
  //       setCount((c) => c + 1)}>Increase: {count}</button>
  //     <SlowComponent />
  //   </div>
  // );
  return (
    <Counter>
      <SlowComponent />
    </Counter>
  );
}
