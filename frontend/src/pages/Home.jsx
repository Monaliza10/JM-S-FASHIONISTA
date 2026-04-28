import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../lib/axios';

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get('/categories');
        setCategories(res.data.slice(0, 3)); // Show top 3 categories
      } catch (err) {
        console.error('Failed to fetch categories:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-sky-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white/80 rounded-3xl border border-primary-100/60 shadow-xl shadow-primary-100/40 backdrop-blur-sm">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-100/60 via-rose-50/70 to-sky-100/60"></div>
        <div className="absolute -top-20 -left-16 w-72 h-72 rounded-full bg-primary-200/30 blur-3xl"></div>
        <div className="absolute -bottom-24 -right-12 w-80 h-80 rounded-full bg-rose-200/30 blur-3xl"></div>
        <div className="absolute top-20 right-1/3 w-56 h-56 rounded-full bg-sky-200/30 blur-3xl"></div>

        <div className="relative px-6 sm:px-10 lg:px-12 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <span className="inline-flex items-center rounded-full border border-primary-200 bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-primary-700 shadow-sm mb-5 animate-fadeIn">
                Welcome Back
              </span>

              <h1 className="text-4xl font-black tracking-tight text-gray-900 sm:text-5xl md:text-6xl mb-5 leading-tight">
                Welcome to <span className="premium-gradient bg-clip-text text-transparent">JM'S Fashionista</span>
              </h1>

              <p className="max-w-xl mx-auto lg:mx-0 text-base text-gray-600 sm:text-lg md:text-xl mb-8">
                Discover the latest trends in fashion. Premium quality, curated collections, and styles that make you stand out.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center px-8 py-3.5 text-base font-bold rounded-xl text-white premium-gradient hover:opacity-90 transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-primary-500/30"
                >
                  Shop Now
                </Link>
                <Link
                  to="/orders"
                  className="inline-flex items-center justify-center px-8 py-3.5 text-base font-bold rounded-xl text-gray-800 bg-white border border-gray-200 hover:bg-gray-50 transition-colors shadow-sm"
                >
                  View My Orders
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3 text-left">
                <div className="rounded-xl border border-white/70 bg-white/70 backdrop-blur p-3">
                  <p className="text-2xl font-black text-gray-900">12k+</p>
                  <p className="text-xs text-gray-600 font-medium">Happy Customers</p>
                </div>
                <div className="rounded-xl border border-white/70 bg-white/70 backdrop-blur p-3">
                  <p className="text-2xl font-black text-gray-900">250+</p>
                  <p className="text-xs text-gray-600 font-medium">New Arrivals</p>
                </div>
                <div className="rounded-xl border border-white/70 bg-white/70 backdrop-blur p-3">
                  <p className="text-2xl font-black text-gray-900">4.9</p>
                  <p className="text-xs text-gray-600 font-medium">Average Rating</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden shadow-lg border border-white/70 bg-white p-2">
                  <img
                    src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200"
                    alt="Fashion collection"
                    className="w-full h-56 sm:h-64 object-cover rounded-xl"
                  />
                </div>
                <div className="space-y-4">
                  <div className="rounded-2xl border border-white/70 bg-white/80 backdrop-blur shadow-md p-5">
                    <p className="text-sm font-bold text-primary-700 mb-1">Today Offer</p>
                    <p className="text-gray-800 font-semibold leading-snug">Up to 35% off selected premium collections</p>
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-lg border border-white/70 bg-white p-2">
                    <img
                      src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1200"
                      alt="Model showcase"
                      className="w-full h-32 sm:h-40 object-cover rounded-xl"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-primary-50/40 to-rose-50/60 py-16 rounded-3xl mt-8 border border-primary-100/50">
        <div className="absolute -left-10 top-12 w-44 h-44 rounded-full bg-primary-200/30 blur-3xl"></div>
        <div className="absolute -right-8 bottom-10 w-44 h-44 rounded-full bg-rose-200/30 blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-12">Shop by Category</h2>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/products?category=${category.slug}`}
                  className="relative rounded-2xl overflow-hidden group h-80 glass block"
                >
                  <div className="absolute inset-0 bg-gray-200 group-hover:scale-105 transition-transform duration-500">
                    {category.image ? (
                      <img src={`/storage/${category.image}`} alt={category.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gradient-to-br from-gray-100 to-gray-200">
                        {category.name}
                      </div>
                    )}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-6 left-6">
                    <h3 className="text-xl font-bold text-white uppercase tracking-wider">{category.name}</h3>
                    <p className="text-sm text-gray-200 mt-1">Explore Collection &rarr;</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
