import React from 'react';

export default function ProductCard({tittle, description, price, image, category, rating, onAdd}) {
    return(
        <div className="w-full">
          <div className="border-2 rounded-2xl p-4 flex items-center justify-center h-48">
            <img
              src={image}
              alt={tittle}
              className="h-full object-contain"
            />
          </div>

          <div className="flex justify-between items-center rounded-xl px-4 py-2 mt-4">
            <h3 className="font-semibold text-sm line-clamp-1">
              {tittle}
            </h3>
            <span className="text-xs text-gray-600 capitalize">
              {category}
            </span>
          </div>

          <div className="rounded-xl px-4 py-2 mt-3">
            <p className="text-sm text-gray-700 line-clamp-2">
              {description}
            </p>
          </div>

          <div className="flex justify-between rounded-xl px-4 py-2 mt-3 text-sm">
            <span>
              ⭐ {rating?.rate}
            </span>
            <span>
              ({rating?.count})
            </span>
          </div>

          <div className="flex justify-between items-center border-2 rounded-xl px-4 py-2 mt-3">
            <span className="font-bold text-lg">
              ${price}
            </span>

            <button
            className="bg-black text-white px-4 py-1 rounded-lg hover:bg-gray-800 transition"
            onClick={onAdd}>
              Comprar
            </button>
          </div>
        </div>
    );
}