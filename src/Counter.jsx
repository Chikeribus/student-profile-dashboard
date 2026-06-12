import { useState } from "react";

const Counter = () => {
  /* Here, state is used to store the initial counter value and update it as the app is running.  */
  const [counter, setCounter] = useState(0);

  /* Here, the Javascript function is defined and then used directly on the buttons. */

  function increment() {
    setCounter((prevCounter) => prevCounter + 1);
  }

  function decrement() {
    setCounter((prevCounter) => prevCounter - 1);
  }

  function reset() {
    setCounter(0);
  }

  return (
    <div className="counter-container">
      <div className="Counter">
        <h2>Counter: {counter}</h2>

        {/* Here, the double ampersand is used as condition to render the texts that shows a button has been clicked. */}
        {counter === 0 && <p className="no-clicks">No clicks yet</p>}
        {counter >= 1 && (
          <p className="no-clicks">You clicked Decrement/Increment </p>
        )}

        <div className="counter-btn">
          <button onClick={decrement} disabled={counter === 0}>
            Decrement
          </button>

          <button onClick={reset} disabled={counter === 0}>
            Reset
          </button>

          <button onClick={increment}>Increment</button>
        </div>
      </div>
    </div>
  );
};

export default Counter;
