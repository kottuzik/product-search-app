
import {useState} from 'react';
import type {Product} from './types/product';
import './App.css';

function App() {
    const [searchQuery, setSearchQuery] = useState('');
    const [products, setProducts] = useState<Product[]>([]);
    const [hasSearched, setHasSearched] = useState(false);


    async function handleSearch() {
       setHasSearched(true);
       setProducts([]);
       const response = await fetch(
           `https://dummyjson.com/products/search?q=${searchQuery}`
       );

       const data = await response.json();

       setProducts(data.products);
    }
  return (
      <main>
        <div className={"wrapper"}>
            <h1>Product Search</h1>
            <span className={"input-search"}>
              <input type="text"
                     placeholder="Search for products..."
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                     className={"input-search-inner"}/>
             <span></span>
         </span>
            <button onClick={handleSearch} className={"button"}>Search</button>

            {!hasSearched && (
                <p>Type the product you're looking for...</p>
            )}

            {hasSearched && (products.length === 0) && (
                <p>Product not found</p>
            )}
        </div>

          <ul className={"products-list"}>
              {products.map((product) => (
                  <li key={product.id} className={"product-item"}>
                      <p className={"title-product"}>
                          {product.title}
                      </p>
                      <p>
                          <span className={"text"}>Description:</span> {product.description}
                      </p>
                      <p>
                        <span className={"text"}>Price:</span> {product.price}
                      </p>
                      <p>
                          <span className={"text"}>Rating:</span> {product.rating}
                      </p>
                      <p>
                          <span className={"text"}>Brand:</span> {product.brand}
                      </p>
                      <p>
                        <span className={"text"}>Stock:</span> {product.stock}
                      </p>
                  </li>
              ))}
          </ul>
      </main>
  );
}

export default App;