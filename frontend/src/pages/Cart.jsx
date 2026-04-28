import { Link, useNavigate } from 'react-router-dom';
import { TrashIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import useCartStore from '../store/cartStore';

export default function Cart() {
  const { items, removeItem, updateQuantity, getCartTotal, clearCart } = useCartStore();
  const navigate = useNavigate();

  const total = getCartTotal();
  const tax = total * 0.12; // 12% placeholder tax (included in price typically, just visual)
  
  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="inline-flex justify-center items-center w-24 h-24 rounded-full bg-primary-50 mb-6">
          <svg className="h-10 w-10 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Your cart is empty</h2>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">Looks like you haven't added anything to your cart yet. Discover our latest collections.</p>
        <Link to="/products" className="btn-premium w-auto inline-flex px-8 py-3">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-8">Shopping Cart</h1>

      <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
        {/* Cart Items */}
        <div className="lg:col-span-8">
          <div className="glass rounded-2xl p-6 sm:p-8 overflow-hidden">
            <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
              <h2 className="text-lg font-bold text-gray-900">{items.length} Items</h2>
              <button 
                onClick={clearCart}
                className="text-sm font-medium text-red-600 hover:text-red-500 transition-colors"
              >
                Clear Cart
              </button>
            </div>
            
            <ul role="list" className="divide-y divide-gray-100">
              {items.map((item, idx) => (
                <li key={`${item.id}-${item.size}-${item.color}-${idx}`} className="flex py-6">
                  
                  <div className="h-28 w-24 shrink-0 overflow-hidden rounded-xl border border-gray-200">
                    <img
                      src={
                        item.primary_image 
                         ? `/storage/${item.primary_image.image_path}` 
                         : (item.images?.[0] ? `/storage/${item.images[0].image_path}` : `https://ui-avatars.com/api/?name=${item.name}&background=fdf4ff&color=a21caf&size=512`)
                      }
                      alt={item.name}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  <div className="ml-4 flex flex-1 flex-col justify-between pt-1">
                    <div>
                      <div className="flex justify-between">
                        <h3 className="text-base font-bold text-gray-900 line-clamp-1">
                          <Link to={`/products/${item.slug}`}>{item.name}</Link>
                        </h3>
                        <p className="ml-4 text-sm font-bold text-gray-900">
                           ₱ {parseFloat(item.price * item.quantity).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </p>
                      </div>
                      <p className="mt-1 text-sm text-gray-500 ₱">{parseFloat(item.price).toLocaleString('en-US', { minimumFractionDigits: 2 })} / each</p>
                      
                      <div className="flex mt-2 text-sm text-gray-500">
                         {item.size && <span className="mr-4">Size: <span className="font-medium text-gray-900">{item.size}</span></span>}
                         {item.color && <span>Color: <span className="font-medium text-gray-900">{item.color}</span></span>}
                      </div>
                    </div>

                    <div className="flex flex-1 items-end justify-between">
                      <div className="flex items-center border border-gray-200 rounded-lg bg-white overflow-hidden shadow-sm">
                        <button 
                          onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)}
                          className="px-3 py-1.5 text-gray-600 hover:bg-gray-50 transition-colors"
                        >-</button>
                        <span className="px-2 text-sm font-medium w-8 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}
                          className="px-3 py-1.5 text-gray-600 hover:bg-gray-50 transition-colors"
                        >+</button>
                      </div>

                      <div className="flex">
                        <button
                          type="button"
                          onClick={() => removeItem(item.id, item.size, item.color)}
                          className="font-medium text-red-500 hover:text-red-400 flex items-center p-2 rounded-lg hover:bg-red-50 transition-colors"
                        >
                          <TrashIcon className="h-5 w-5" aria-hidden="true" />
                          <span className="sr-only">Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-4 mt-8 lg:mt-0">
          <div className="glass rounded-2xl p-6 sm:p-8 lg:sticky lg:top-24">
            <h2 className="text-lg font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">Order Summary</h2>

            <dl className="space-y-4 text-sm text-gray-600">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="font-medium text-gray-900">₱ {total.toLocaleString('en-US', { minimumFractionDigits: 2 })}</dd>
              </div>
              
              <div className="flex justify-between border-t border-gray-200 pt-4">
                <dt className="text-base font-bold text-gray-900">Estimated Total</dt>
                <dd className="text-xl font-black text-gray-900">₱ {total.toLocaleString('en-US', { minimumFractionDigits: 2 })}</dd>
              </div>
            </dl>

            <p className="mt-4 text-xs text-gray-500 text-center">Shipping and taxes calculated at checkout.</p>

            <div className="mt-8">
              <button
                onClick={() => navigate('/checkout')}
                className="btn-premium py-4 w-full flex items-center justify-center text-lg shadow-lg shadow-primary-500/30"
              >
                Proceed to Checkout
                <ArrowRightIcon className="ml-2 h-5 w-5" />
              </button>
            </div>
            
            <div className="mt-6 flex justify-center text-center text-sm text-gray-500 border-t border-gray-100 pt-6">
              <p>
                or{' '}
                <button
                  type="button"
                  onClick={() => navigate('/products')}
                  className="font-medium text-primary-600 hover:text-primary-500 transition-colors"
                >
                  Continue Shopping<span aria-hidden="true"> &rarr;</span>
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
