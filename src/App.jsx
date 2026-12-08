import Counter from './components/Counter.jsx';
import RandomNumberGenerator from './components/RandomNumberGenerator.jsx';
import Card from './components/Card.jsx';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Dashboard</h1>
        <p className="app__subtitle">Two independent tools, one clean workspace.</p>
      </header>

      <main className="app__grid">
        <Card title="Counter" accent="indigo">
          <Counter />
        </Card>

        <Card title="Random Number Generator" accent="teal">
          <RandomNumberGenerator />
        </Card>
      </main>
    </div>
  );
}

export default App;