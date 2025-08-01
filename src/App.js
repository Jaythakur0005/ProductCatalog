import React from 'react';
import ProductList from './components/ProductList';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Product Catalog</h1>
        <p>Browse all available products</p>
      </header>
      
      <main>
        <ProductList />
      </main>
    </div>
  );
}

export default App;
