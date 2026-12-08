import { useState } from 'react';
import './Counter.css';

const MINIMUM_VALUE = 0;

function Counter() {
  const [count, setCount] = useState(0);

  const isAtMinimum = count === MINIMUM_VALUE;

  const handleIncrement = () => {
    setCount((previousCount) => previousCount + 1);
  };

  const handleDecrement = () => {
    setCount((previousCount) => Math.max(MINIMUM_VALUE, previousCount - 1));
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="counter">
      <p className="counter__value" aria-live="polite" data-testid="counter-value">
        {count}
      </p>

      {isAtMinimum && (
        <p className="counter__message" role="status">
          Minimum limit reached
        </p>
      )}

      <div className="counter__controls">
        <button
          type="button"
          className="btn btn--danger"
          onClick={handleDecrement}
          disabled={isAtMinimum}
          aria-label="Decrement counter by 1"
        >
          Decrement
        </button>

        <button
          type="button"
          className="btn btn--primary"
          onClick={handleIncrement}
          aria-label="Increment counter by 1"
        >
          Increment
        </button>

        <button
          type="button"
          className="btn btn--ghost"
          onClick={handleReset}
          aria-label="Reset counter to 0"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;