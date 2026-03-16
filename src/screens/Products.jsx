
/*
  - useState([]) aqui guardar los productos en un estado llamado products
  - useEffect() se ejecuta una sola vez para cargar la pagina
  - fetch('url') llama a la API
  - then() convierte la respuesta a JSON
  - setProducts(data) Guarda los productos en el estado
*/

import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import React from 'react';

export default function Products({onAddToCart}) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data))
  }, []);


  return (
  <div className="pt-24 px-6 bg-gray-100 min-h-screen">
    <h1 className="text-4xl font-bold text-gray-900 mb-10">Productos</h1>

    {/* GRID RESPONSIVE */}
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

      {products.map(product => (
        <ProductCard
        key={product.id}
        tittle={product.title}
        description={product.description}
        price={product.price}
        image={product.image}
        category={product.category}
        rating={product.rating}
        
        // Le pasamos la función al producto -- onAddToCart es la función que se ejecuta al hacer click en el botón de comprar
        onAdd = {() => onAddToCart(product)}
        />
      ))}

    </div>
  </div>
  );
}


/*
  - map -> recorre el arreglo de productos
  - line-clamp-2 -> cortar textos muy largos
  - object-contain -> mantiene la proporcion de las imagenes


<div
          key={product.id}
          className="bg-white border-2 rounded-3xl p-5 flex flex-col justify-between transition hover:shadow-xl"
        >

          
          <div className="border-2 rounded-2xl p-4 flex items-center justify-center h-48">
            <img
              src={product.image}
              alt={product.title}
              className="h-full object-contain"
            />
          </div>

          
          <div className="flex justify-between items-center rounded-xl px-4 py-2 mt-4">
            <h3 className="font-semibold text-sm line-clamp-1">
              {product.title}
            </h3>
            <span className="text-xs text-gray-600 capitalize">
              {product.category}
            </span>
          </div>

          
          <div className="rounded-xl px-4 py-2 mt-3">
            <p className="text-sm text-gray-700 line-clamp-2">
              {product.description}
            </p>
          </div>

          
          <div className="flex justify-between rounded-xl px-4 py-2 mt-3 text-sm">
            <span>
              ⭐ {product.rating?.rate}
            </span>
            <span>
              ({product.rating?.count})
            </span>
          </div>

          
          <div className="flex justify-between items-center border-2 rounded-xl px-4 py-2 mt-3">
            <span className="font-bold text-lg">
              ${product.price}
            </span>

            <button className="bg-black text-white px-4 py-1 rounded-lg hover:bg-gray-800 transition">
              Comprar
            </button>
          </div>

        </div>

*/