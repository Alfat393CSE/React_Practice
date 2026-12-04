import { useState } from "react";

import "./App.css";

function App() {
  const [counter, setCounter] = useState(15);

  function addValue() {
    setCounter((i) => i + 1);
  }
  function addTwoValue() {
    setCounter((i) => i + 1);
    setCounter((i) => i + 1);
  }
  function removeValue() {
    setCounter((i) => i - 1);
  }

  return (
    <>
      <h1>Counter {counter} </h1>
      <button onClick={addValue}>Add Value</button>
      <button onClick={addTwoValue}>Add Two Value</button>
      <button onClick={removeValue}>Remove Value</button>
    </>
  );
}

export default App;
