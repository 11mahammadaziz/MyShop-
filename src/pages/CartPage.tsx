import React from 'react';
import { Minus, Plus, Trash2, ShoppingBag, Send } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

export function CartPage() {
  const { cart, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU').format(price);
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;

    const orderSummary = cart.map((item, index) => 
      `${index + 1}. ${item.product.name}\n   Количество: ${item.quantity} шт.\n   Цена за единицу: ${formatPrice(item.product.price)} ₽\n   Подытог: ${formatPrice(item.product.price * item.quantity)} ₽`
    ).join('\n\n');
    
    const totalPrice = formatPrice(getTotalPrice());
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    const message = `🛒 НОВЫЙ ЗАКАЗ\n\n${orderSummary}\n\n📊 ИТОГО:\n• Товаров: ${totalItems} шт.\n• Общая сумма: ${totalPrice} ₽\n\n✅ Готов к оформлению!`;
    
    const telegramUrl = `https://t.me/anomin_shop_bot`;
    window.open(telegramUrl, '_blank');
    
    // Показываем уведомление пользователю
    alert(`Заказ готов к оформлению!\n\nВы будете перенаправлены в Telegram-бот @anomin_shop_bot для завершения покупки.\n\nОбщая сумма: ${totalPrice} ₽`);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-16">
            <ShoppingBag className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Ваша корзина пуста
            </h2>
            <p className="text-gray-600 mb-8">
              Добавьте товары из каталога, чтобы оформить заказ
            </p>
            <button
              onClick={() => window.location.href = '/catalog'}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Перейти в каталог
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Корзина покупок
          </h1>
          <button
            onClick={clearCart}
            className="text-red-600 hover:text-red-700 transition-colors flex items-center"
          >
            <Trash2 className="h-4 w-4 mr-1" />
            Очистить корзину
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div key={item.product.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  
                  <div className="ml-6 flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {item.product.name}
                    </h3>
                    <p className="text-gray-600 text-sm mt-1">
                      {item.product.category}
                    </p>
                    <p className="text-lg font-bold text-gray-900 mt-2">
                      {formatPrice(item.product.price)} ₽
                    </p>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="flex items-center border border-gray-300 rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="p-2 hover:bg-gray-100 transition-colors"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="px-4 py-2 min-w-[3rem] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="p-2 hover:bg-gray-100 transition-colors"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-red-600 hover:text-red-700 transition-colors p-2"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Подытог:</span>
                    <span className="font-semibold">
                      {formatPrice(item.product.price * item.quantity)} ₽
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Итог заказа
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Товаров в корзине:</span>
                  <span>{cart.reduce((acc, item) => acc + item.quantity, 0)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Подытог:</span>
                  <span>{formatPrice(getTotalPrice())} ₽</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Доставка:</span>
                  <span className="text-green-600">Бесплатно</span>
                </div>
                <hr />
                <div className="flex justify-between text-lg font-bold">
                  <span>Итого:</span>
                  <span>{formatPrice(getTotalPrice())} ₽</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
              >
                <Send className="h-5 w-5 mr-2" />
                Оформить заказ в Telegram
              </button>

              <p className="text-xs text-gray-500 mt-3 text-center">
                После нажатия вы будете перенаправлены в Telegram-бот для завершения заказа
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}