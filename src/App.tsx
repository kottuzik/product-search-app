
import { useState, type FormEvent } from 'react';
import type { Product, ProductsResponse } from './types/product';
import './App.css';

function App() {
    const [searchQuery, setSearchQuery] = useState('');
    const [products, setProducts] = useState<Product[]>([]);
    const [hasSearched, setHasSearched] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('')

    async function fetchProducts(query: string) {
        const trimmedQuery = query.trim();
        const url = trimmedQuery
            ? `https://dummyjson.com/products/search?q=${encodeURIComponent(trimmedQuery)}`
            : 'https://dummyjson.com/products?limit=100';

        setHasSearched(true);
        setProducts([]);
        setLoading(true);
        setError('')

        try {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error('Failed to fetch products');
            }

            const data = (await response.json()) as ProductsResponse;

            if(trimmedQuery) {
                const productsByTitle = data.products.filter(product =>
                    product.title
                        .toLowerCase()
                        .includes(trimmedQuery.toLowerCase())
                );
                setProducts(productsByTitle);
            } else {
                setProducts(data.products);
            }

        } catch {
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    async function handleSearch(event: FormEvent<HTMLFormElement>) {

        event.preventDefault();

        await fetchProducts(searchQuery);
    }

     async function handleShowAll() {
        setSearchQuery('');

         await fetchProducts('');
     }
   return (
      <main>
        <div className={"wrapper"}>
            <h1>Product Search</h1>
           <form onSubmit={handleSearch} className={"form"}>
                <span className={"input-search"}>
                  <input type="text"
                         placeholder="Search for products..."
                         value={searchQuery}
                         onChange={(e) => setSearchQuery(e.target.value)}
                         className={"input-search-inner"}/>
                 <span></span>
            </span>
               <button type="submit"
                       className={"button"} disabled={loading || !searchQuery.trim()}>
                       Search
           </button>

               <button type="button"
                       onClick={handleShowAll}
                       className={"button"}
                        disabled={loading}>
                   Show all products
               </button>
           </form>

            {loading && (
                <p>Loading...</p>
            )}

            {error && (
                <p>{error}</p>
            )}

            {!hasSearched && !loading &&(
                <p>Type the product you're looking for...</p>
            )}

            {hasSearched && !loading && !error && (products.length === 0) && (
                <p>Product not found</p>
            )}
        </div>

          <ol className={"products-list"}>
              {products.map((product) => (
                  <li key={product.id} className={"product-item"}>
                      <p className={"title-product"}>
                          {product.title}
                      </p>
                      <p>
                          <span className={"text"}>Notes:</span> {product.description}
                      </p>
                      <p>
                        <span className={"text"}>Price:</span>{' '}
                          ${product.price.toFixed(2)}
                      </p>
                      <p>
                          <span className={"text"}>Rating:</span>{' '}
                          {product.rating}
                      </p>
                      <p>
                          <span className={"text"}>Brand:</span>{' '}
                          {product.brand}
                      </p>
                      <p>
                        <span className={"text"}>Stock:</span>{' '} {product.stock}
                      </p>
                  </li>
              ))}
          </ol>
      </main>
  );
}

export default App;