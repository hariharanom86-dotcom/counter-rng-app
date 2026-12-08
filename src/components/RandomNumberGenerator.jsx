import { useState } from 'react';
import './RandomNumberGenerator.css';

const MIN_NUMBER = 1;
const MAX_NUMBER = 100;

function generateRandomInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function RandomNumberGenerator() {
  const [randomNumber, setRandomNumber] = useState(null);

  const handleGenerate = () => {
    setRandomNumber(generateRandomInteger(MIN_NUMBER, MAX_NUMBER));
  };

  return (
    <div className="rng">
      <div className="rng__display" aria-live="polite">
        {randomNumber === null ? (
          <p className="rng__placeholder">No number generated yet</p>
        ) : (
          <p className="rng__value" data-testid="random-number">
            {randomNumber}
          </p>
        )}
      </div>

      <button
        type="button"
        className="btn btn--primary btn--wide"
        onClick={handleGenerate}
        aria-label="Generate a random number between 1 and 100"
      >
        Generate Random Number
      </button>
    </div>
  );
}

export default RandomNumberGenerator;