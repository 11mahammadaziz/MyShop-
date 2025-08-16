import React, { useState } from 'react';
import { Download, Upload, Database, Trash2, RefreshCw } from 'lucide-react';
import { useProducts } from '../contexts/ProductContext';
import { useCart } from '../contexts/CartContext';

export function DataPage() {
  const { products } = useProducts();
  const { cart, clearCart } = useCart();
  const [uploadData, setUploadData] = useState('');

  const exportData = () => {
    const data = {
      products,
      cart,
      timestamp: new Date().toISOString(),
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `shophub-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    try {
      const data = JSON.parse(uploadData);
      if (data.products && Array.isArray(data.products)) {
        localStorage.setItem('products', JSON.stringify(data.products));
      }
      if (data.cart && Array.isArray(data.cart)) {
        localStorage.setItem('cart', JSON.stringify(data.cart));
      }
      alert('Данные успешно импортированы! Перезагрузите страницу.');
      setUploadData('');
    } catch (error) {
      alert('Ошибка при импорте данных. Проверьте формат файла.');
    }
  };

  const clearAllData = () => {
    if (window.confirm('Вы уверены, что хотите очистить все данные? Это действие нельзя отменить.')) {
      localStorage.removeItem('products');
      localStorage.removeItem('cart');
      alert('Все данные очищены! Перезагрузите страницу.');
    }
  };

  const getLocalStorageSize = () => {
    let totalSize = 0;
    for (const key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        totalSize += localStorage[key].length;
      }
    }
    return (totalSize / 1024).toFixed(2); // KB
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Управление данными
          </h1>
          <p className="text-gray-600">
            Экспорт, импорт и управление данными магазина
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Database className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Товаров в каталоге</p>
                <p className="text-2xl font-bold text-gray-900">{products.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-lg">
                <RefreshCw className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Товаров в корзине</p>
                <p className="text-2xl font-bold text-gray-900">
                  {cart.reduce((acc, item) => acc + item.quantity, 0)}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="bg-purple-100 p-3 rounded-lg">
                <Database className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Размер хранилища</p>
                <p className="text-2xl font-bold text-gray-900">{getLocalStorageSize()} KB</p>
              </div>
            </div>
          </div>
        </div>

        {/* Export Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Экспорт данных
          </h2>
          <p className="text-gray-600 mb-4">
            Скачайте все данные магазина в формате JSON для резервного копирования
          </p>
          <button
            onClick={exportData}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
          >
            <Download className="h-5 w-5 mr-2" />
            Экспортировать данные
          </button>
        </div>

        {/* Import Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Импорт данных
          </h2>
          <p className="text-gray-600 mb-4">
            Загрузите данные из JSON файла для восстановления
          </p>
          
          <div className="space-y-4">
            <textarea
              value={uploadData}
              onChange={(e) => setUploadData(e.target.value)}
              placeholder="Вставьте JSON данные здесь..."
              rows={8}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-sm"
            />
            
            <div className="flex space-x-4">
              <button
                onClick={handleImport}
                disabled={!uploadData.trim()}
                className={`px-6 py-3 rounded-lg transition-colors flex items-center ${
                  uploadData.trim()
                    ? 'bg-green-600 text-white hover:bg-green-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <Upload className="h-5 w-5 mr-2" />
                Импортировать данные
              </button>
              
              <button
                onClick={() => setUploadData('')}
                className="bg-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Очистить
              </button>
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Управление данными
          </h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Очистить корзину
              </h3>
              <p className="text-gray-600 mb-3">
                Удалить все товары из корзины покупок
              </p>
              <button
                onClick={() => {
                  if (window.confirm('Очистить корзину?')) {
                    clearCart();
                  }
                }}
                className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition-colors flex items-center"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Очистить корзину
              </button>
            </div>

            <hr />

            <div>
              <h3 className="text-lg font-medium text-red-900 mb-2">
                Опасная зона
              </h3>
              <p className="text-gray-600 mb-3">
                Полное удаление всех данных из локального хранилища
              </p>
              <button
                onClick={clearAllData}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Очистить все данные
              </button>
            </div>
          </div>
        </div>

        {/* Current Data Preview */}
        <div className="bg-white rounded-lg shadow-md p-6 mt-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Предпросмотр данных
          </h2>
          
          <div className="bg-gray-100 rounded-lg p-4 overflow-auto max-h-96">
            <pre className="text-sm font-mono">
              {JSON.stringify({ products, cart }, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}