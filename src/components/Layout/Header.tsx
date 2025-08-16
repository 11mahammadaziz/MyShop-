import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Home, Package, Database, Settings } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';

export function Header() {
  const { getTotalItems } = useCart();
  const location = useLocation();
  const totalItems = getTotalItems();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Package className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">ShopHub</span>
          </Link>

          <nav className="flex items-center space-x-6">
            <Link
              to="/"
              className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors ${
                isActive('/') 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
              }`}
            >
              <Home className="h-5 w-5" />
              <span className="hidden sm:inline">Главная</span>
            </Link>

            <Link
              to="/catalog"
              className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors ${
                isActive('/catalog') 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
              }`}
            >
              <Package className="h-5 w-5" />
              <span className="hidden sm:inline">Каталог</span>
            </Link>

            <Link
              to="/cart"
              className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors relative ${
                isActive('/cart') 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
              }`}
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="hidden sm:inline">Корзина</span>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            <Link
              to="/admin"
              className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors ${
                isActive('/admin') 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
              }`}
            >
              <Settings className="h-5 w-5" />
              <span className="hidden sm:inline">Админ</span>
            </Link>

            <Link
              to="/data"
              className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors ${
                isActive('/data') 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
              }`}
            >
              <Database className="h-5 w-5" />
              <span className="hidden sm:inline">Данные</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}