import { Link } from 'react-router-dom';
import type { Product } from '../services/catalogService';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Link
      to={`/products/${product.id}`}
      className="group block border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
    >
      <div className="aspect-square bg-gray-200 overflow-hidden">
        {product.primary_image_url ? (
          <img
            src={product.primary_image_url}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            Sin imagen
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">
          {product.name}
        </h3>
        {product.category && (
          <p className="text-sm text-gray-500 mt-1">{product.category}</p>
        )}
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">
            ${Number(product.base_price).toFixed(2)}
          </span>
          {product.has_stock ? (
            <span className="text-sm text-green-600 font-medium">En stock</span>
          ) : (
            <span className="text-sm text-red-600 font-medium">Agotado</span>
          )}
        </div>
      </div>
    </Link>
  );
};
