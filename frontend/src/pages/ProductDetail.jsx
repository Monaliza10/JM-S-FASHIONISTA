import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ShieldCheckIcon, TruckIcon, ArrowPathIcon } from '@heroicons/react/24/outline';
import api from '../lib/axios';
import useCartStore from '../store/cartStore';

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCartStore();

  const [activeImage, setActiveImage] = useState(null);

  const hasRequiredSelections = () => {
    if (product.size && !selectedSize) {
      toast.warn('Please select a size');
      return false;
    }
    if (product.color && !selectedColor) {
      toast.warn('Please select a color');
      return false;
    }

    return true;
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${slug}`);
        setProduct(res.data);

        // Setup defaults
        if (res.data.size) {
          setSelectedSize(res.data.size.split(',')[0].trim());
        }
        if (res.data.color) {
          setSelectedColor(res.data.color.split(',')[0].trim());
        }

        const primary = res.data.images?.find(img => img.is_primary) || res.data.images?.[0];
        if (primary) {
          setActiveImage(`/storage/${primary.image_path}`);
        } else {
          setActiveImage(`https://ui-avatars.com/api/?name=${res.data.name}&background=fdf4ff&color=a21caf&size=800`);
        }

      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [slug]);

  const handleAddToCart = () => {
    if (!hasRequiredSelections()) {
      return;
    }

    addItem(product, quantity, selectedSize, selectedColor);
    toast.success(`${quantity} ${product.name} added to cart`);
  };

  const handleBuyNow = () => {
    if (!hasRequiredSelections()) {
      return;
    }

    addItem(product, quantity, selectedSize, selectedColor);
    navigate('/checkout');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-40">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!product) {
    return <div className="text-center py-20 text-2xl font-bold">Product not found</div>;
  }

  const sizes = product.size ? product.size.split(',').map(s => s.trim()) : [];
  const colors = product.color ? product.color.split(',').map(c => c.trim()) : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex items-center space-x-2 text-sm text-gray-500">
          <li><Link to="/" className="hover:text-primary-600">Home</Link></li>
          <li><svg className="h-5 w-5 text-gray-300" fill="currentColor" viewBox="0 0 20 20"><path d="M5.555 17.776l8-16 .894.448-8 16-.894-.448z" /></svg></li>
          <li><Link to="/products" className="hover:text-primary-600">Products</Link></li>
          <li><svg className="h-5 w-5 text-gray-300" fill="currentColor" viewBox="0 0 20 20"><path d="M5.555 17.776l8-16 .894.448-8 16-.894-.448z" /></svg></li>
          <li className="font-medium text-gray-900">{product.name}</li>
        </ol>
      </nav>

      <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">

        {/* Product Images */}
        <div className="flex flex-col-reverse lg:flex-row gap-4 mb-10 lg:mb-0">
          {/* Thumbnails */}
          {product.images?.length > 1 && (
            <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-y-auto w-full lg:w-24 shrink-0">
              {product.images.map(img => (
                <button
                  key={img.id}
                  onClick={() => setActiveImage(`/storage/${img.image_path}`)}
                  className={`relative h-24 w-24 sm:h-20 sm:w-20 lg:h-24 lg:w-full shrink-0 rounded-xl overflow-hidden bg-gray-100 ${activeImage === `/storage/${img.image_path}` ? 'ring-2 ring-primary-500' : 'ring-1 ring-gray-200'}`}
                >
                  <img src={`/storage/${img.image_path}`} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Main Image */}
          <div className="flex-1 rounded-3xl overflow-hidden bg-gray-100 aspect-[4/5] relative">
            <img src={activeImage} alt={product.name} className="w-full h-full object-cover object-center" />
            {product.stock <= 5 && product.stock > 0 && (
              <div className="absolute top-4 right-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800 shadow-sm backdrop-blur-md bg-opacity-90">
                  Only {product.stock} left in stock
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <p className="text-primary-600 font-medium tracking-wide mb-2 uppercase text-sm">{product.category?.name}</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 mb-4">{product.name}</h1>
          <p className="text-3xl font-black text-gray-900 mb-6">
            ₱ {parseFloat(product.price).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>

          <div className="prose prose-sm text-gray-500 mb-8">
            <p className="text-base leading-relaxed">{product.description}</p>
          </div>

          <div className="border-t border-gray-200 pt-8 mb-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

              {/* Size Selector */}
              {sizes.length > 0 && (
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-sm font-medium text-gray-900">Select Size</h3>
                    <a href="#" className="text-sm font-medium text-primary-600 hover:text-primary-500">Size guide</a>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-3 py-3 text-sm font-medium rounded-xl border flex items-center justify-center transition-all ${selectedSize === size
                          ? 'bg-gray-900 text-white border-gray-900 shadow-md transform scale-105'
                          : 'bg-white text-gray-900 border-gray-200 hover:border-gray-400 hover:bg-gray-50'
                          }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Color Selector */}
              {colors.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-2">Select Color</h3>
                  <div className="flex flex-wrap gap-2">
                    {colors.map(color => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2 text-sm font-medium rounded-xl border transition-all ${selectedColor === color
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-md transform scale-105'
                          : 'bg-white text-gray-900 border-gray-200 hover:border-gray-400 hover:bg-gray-50'
                          }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-2">Quantity</h3>
                <div className="flex items-center border border-gray-200 rounded-xl w-32 bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 text-gray-600 hover:text-primary-600 transition-colors"
                  >-</button>
                  <span className="flex-1 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    disabled={quantity >= product.stock}
                    className="px-4 py-3 text-gray-600 hover:text-primary-600 transition-colors disabled:opacity-50"
                  >+</button>
                </div>
              </div>

            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="btn-premium py-4 text-base tracking-wide h-14"
            >
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart — ₱ ' + (product.price * quantity).toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </button>
            <button
              onClick={handleBuyNow}
              disabled={product.stock === 0}
              className="h-14 px-6 rounded-xl bg-primary-600 text-white font-semibold tracking-wide hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Buy Now
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-gray-100">
            <div className="flex items-center text-gray-500">
              <ShieldCheckIcon className="h-6 w-6 mr-3 text-emerald-500" />
              <span className="text-sm font-medium">100% Secure Checkout</span>
            </div>
            <div className="flex items-center text-gray-500">
              <TruckIcon className="h-6 w-6 mr-3 text-blue-500" />
              <span className="text-sm font-medium">Free Shipping over ₱3,000</span>
            </div>
            <div className="flex items-center text-gray-500">
              <ArrowPathIcon className="h-6 w-6 mr-3 text-primary-500" />
              <span className="text-sm font-medium">30-Day Easy Returns</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
