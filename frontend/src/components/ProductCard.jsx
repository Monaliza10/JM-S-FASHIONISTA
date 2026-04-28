import { Link } from 'react-router-dom';
import useCartStore from '../store/cartStore';
import { toast } from 'react-toastify';

export default function ProductCard({ product }) {
  const { addItem } = useCartStore();

  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevent navigating to detail page if clicked from card
    
    // Quick add to cart (assumes first available size/color or none required)
    const defaultSize = product.size ? product.size.split(',')[0].trim() : null;
    const defaultColor = product.color || null;
    
    addItem(product, 1, defaultSize, defaultColor);
    toast.success(`${product.name} added to cart!`);
  };

  const getImageUrl = () => {
    const primary = product.primary_image || (product.images && product.images[0]);
    if (primary && primary.image_path) {
      return `/storage/${primary.image_path}`;
    }
    // Fallback if no image uploaded
    return `https://ui-avatars.com/api/?name=${product.name}&background=fdf4ff&color=a21caf&size=512`;
  };

  return (
    <Link to={`/products/${product.slug}`} className="group block h-full">
      <div className="glass flex flex-col h-full rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
        
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
          <img
            src={getImageUrl()}
            alt={product.name}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
          {product.is_featured && (
            <div className="absolute top-4 left-4">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium premium-gradient text-white shadow-sm">
                Featured
              </span>
            </div>
          )}
          {product.stock <= 5 && product.stock > 0 && (
            <div className="absolute top-4 right-4">
               <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 shadow-sm">
                 Only {product.stock} left
               </span>
            </div>
          )}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-white/60 flex items-center justify-center backdrop-blur-sm z-10">
               <span className="px-4 py-2 bg-gray-900 text-white rounded-lg font-bold tracking-wider uppercase">Out of Stock</span>
            </div>
          )}
        </div>

        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-primary-600 mb-1">
                  {product.category?.name}
                </p>
                <h3 className="text-lg font-bold text-gray-900 line-clamp-2">
                  {product.name}
                </h3>
              </div>
            </div>
          </div>
          
          <div className="mt-4 flex items-center justify-between">
            <p className="text-xl font-black text-gray-900">
              ₱ {parseFloat(product.price).toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </p>
            
            <button
               onClick={handleAddToCart}
               disabled={product.stock === 0}
               className="p-2.5 rounded-full bg-gray-50 text-gray-900 hover:bg-primary-500 hover:text-white transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed border border-gray-200"
               aria-label="Add to cart"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </button>
          </div>
        </div>
        
      </div>
    </Link>
  );
}
