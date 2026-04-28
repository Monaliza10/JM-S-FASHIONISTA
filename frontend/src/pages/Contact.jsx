import React from 'react';
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from '@heroicons/react/24/outline';

export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl mb-4">
          Get in Touch
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
          Have a question or just want to say hi? We'd love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-8">
          <div className="glass p-8 rounded-3xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 font-primary">Contact Information</h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 bg-primary-50 p-3 rounded-xl border border-primary-100">
                  <EnvelopeIcon className="h-6 w-6 text-primary-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Email Us</p>
                  <p className="text-lg font-bold text-gray-900">support@jmfashionista.com</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 bg-primary-50 p-3 rounded-xl border border-primary-100">
                  <PhoneIcon className="h-6 w-6 text-primary-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Call Us</p>
                  <p className="text-lg font-bold text-gray-900">+63 912 345 6789</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 bg-primary-50 p-3 rounded-xl border border-primary-100">
                  <MapPinIcon className="h-6 w-6 text-primary-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Visit Our Studio</p>
                  <p className="text-lg font-bold text-gray-900 leading-relaxed">
                    123 Fashion Ave, Retail District,<br />
                    Metro Manila, Philippines 1200
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-primary-900 rounded-3xl p-8 text-white relative overflow-hidden">
             <div className="relative z-10">
                <h3 className="text-xl font-bold mb-2">Customer Service Hours</h3>
                <p className="text-primary-200">Monday - Friday: 9am - 6pm</p>
                <p className="text-primary-200">Saturday: 10am - 4pm</p>
                <p className="text-primary-200">Sunday: Closed</p>
             </div>
             {/* Abstract circle decoration */}
             <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-primary-800 rounded-full opacity-50 blur-xl"></div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="glass p-8 rounded-3xl h-full shadow-2xl border-primary-100/50">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 font-primary">Send us a Message</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                <input type="text" className="input-premium" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                <input type="text" className="input-premium" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input type="email" className="input-premium" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
              <select className="input-premium">
                <option>General Inquiry</option>
                <option>Order Support</option>
                <option>Return & Exchange</option>
                <option>Others</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
              <textarea rows={4} className="input-premium"></textarea>
            </div>
            <button type="submit" className="btn-premium py-4">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
