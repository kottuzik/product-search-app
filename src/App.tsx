
import {useState} from 'react';
import type {Product} from './types/product';
import './App.css';

function App() {
    const [searchQuery, setSearchQuery] = useState('');
    const [products, setProducts] = useState<Product[]>([]);


    async function handleSearch() {
       const response = await fetch(
           `https://dummyjson.com/products/search?q=${searchQuery}`
       );

       const data = await response.json();

       setProducts(data.products);
    }
  return (
      <main>
        <h1>Product Search</h1>
          <input type="text"
                 placeholder="Search for products..."
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)} />
          <button onClick={handleSearch}>Search</button>

          <ul>
              {products.map((product) => (
                  <li key={product.id}>{product.title}</li>
              ))}
          </ul>
      </main>
  );
}

export default App;