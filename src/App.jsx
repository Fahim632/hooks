import { useState } from "react";

function App() {
  const [demo, setDemo] = useState(10);
  const [message, setMessage] = useState("");

  const increment = () => {
    if (demo < 10) {
      setDemo(demo + 1);
      setMessage("");
    } else {
      setMessage("10 er upore jawar dorkar nei");
    }
  };

  const decrement = () => {
    if (demo > 1) {
      setDemo(demo - 1);
      setMessage("");
    } else {
      setMessage("10 er niche jawar dorkar nei");
    }
  };

  return (
    <div>
      <h1>{demo}</h1>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <p style={{ color: 'red' }}>{message}</p>
    </div>
  );
}

export default App;
