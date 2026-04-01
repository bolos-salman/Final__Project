import React from 'react';
import Header from './Header/Header';
import Home from './Home/Home';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Home />
      </main>
    </div>
  );
}

export default App;
