import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../lib/axios';
import ProductCard from '../components/ProductCard';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ current_page: 1, last_page: 1 });

  // Filters state
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    search: searchParams.get('search') || '',
    min_price: searchParams.get('min_price') || '',
    max_price: searchParams.get('max_price') || '',
    sort: 'created_at',
    dir: 'desc',
    page: searchParams.get('page') || 1,
  });

  // Keep filters in sync with URL (e.g. clicking Navbar "Dresses/Tops")
  useEffect(() => {
    const nextFromUrl = {
      category: searchParams.get('category') || '',
      search: searchParams.get('search') || '',
      min_price: searchParams.get('min_price') || '',
      max_price: searchParams.get('max_price') || '',
      page: Number(searchParams.get('page') || 1),
    };

    setFilters(prev => {
      const next = { ...prev, ...nextFromUrl };
      const unchanged =
        prev.category === next.category &&
        prev.search === next.search &&
        prev.min_price === next.min_price &&
        prev.max_price === next.max_price &&
        Number(prev.page) === Number(next.page);
      return unchanged ? prev : next;
    });
  }, [searchParams]);

  // Fetch Categories for sidebar
  useEffect(() => {
    api.get('/categories').then(res => setCategories(res.data));
  }, []);

  // Fetch Products when filters change
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
          if (value) queryParams.append(key, value);
        });

        // Update URL to match state
        setSearchParams(queryParams, { replace: true });

        const res = await api.get(`/products?${queryParams.toString()}`);
        setProducts(res.data.data);
        setPagination({
          current_page: res.data.current_page,
          last_page: res.data.last_page,
        });
      } catch (error) {
        console.error("Failed to fetch products", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [filters, setSearchParams]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    handleFilterChange('search', fd.get('searchQuery'));
  };

  const clearFilters = () => {
    setFilters({
      category: '', search: '', min_price: '', max_price: '', sort: 'created_at', dir: 'desc', page: 1
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Page Header */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl mb-4">
          Our Collection
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
          Discover the latest trends and timeless classics designed for you.
        </p>
      </div>

      <div>
        {/* Product Grid */}
        <div className="w-full">
          
          <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500 font-medium">
              Showing <span className="font-bold text-gray-900">{products.length}</span> results
            </p>
            <div className="flex items-center space-x-2">
               <label className="text-sm text-gray-500">Sort by:</label>
               <select 
                 className="text-sm border-gray-300 rounded-md shadow-sm focus:border-primary-500 focus:ring-primary-500 bg-gray-50"
                 onChange={(e) => {
                   const [sort, dir] = e.target.value.split('_');
                   setFilters(prev => ({ ...prev, sort, dir }));
                 }}
                 value={`${filters.sort}_${filters.dir}`}
               >
                 <option value="created_at_desc">Newest First</option>
                 <option value="price_asc">Price: Low to High</option>
                 <option value="price_desc">Price: High to Low</option>
                 <option value="name_asc">Name: A to Z</option>
               </select>
            </div>
          </div>

          {loading ? (
             <div className="flex justify-center items-center py-20">
               <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
             </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
               <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
               </svg>
               <h3 className="mt-2 text-sm font-medium text-gray-900">No products found</h3>
               <p className="mt-1 text-sm text-gray-500">Try adjusting your search or filters.</p>
               <div className="mt-6">
                 <button onClick={clearFilters} className="btn-premium w-auto px-6 mx-auto">Clear Filters</button>
               </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              
              {/* Pagination */}
              {pagination.last_page > 1 && (
                <div className="mt-12 flex justify-center">
                   <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                     <button
                       onClick={() => handleFilterChange('page', Math.max(1, pagination.current_page - 1))}
                       disabled={pagination.current_page === 1}
                       className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                     >
                       Previous
                     </button>
                     <button
                       onClick={() => handleFilterChange('page', Math.min(pagination.last_page, pagination.current_page + 1))}
                       disabled={pagination.current_page === pagination.last_page}
                       className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                     >
                       Next
                     </button>
                   </nav>
                </div>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
}
