import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, ProductContextType } from '../types';

const ProductContext = createContext<ProductContextType | undefined>(undefined);

const initialProducts: Product[] = [
  {
    id: '1',
    name: 'Беспроводные наушники',
    description: 'Высококачественные беспроводные наушники с шумоподавлением. Время работы до 30 часов.',
    price: 15990,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Электроника',
    inStock: true,
  },
  {
    id: '2',
    name: 'Умные часы',
    description: 'Стильные умные часы с мониторингом здоровья и уведомлениями.',
    price: 12500,
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Электроника',
    inStock: true,
  },
  {
    id: '3',
    name: 'Портативная колонка',
    description: 'Мощная портативная колонка с защитой от воды IPX7.',
    price: 4990,
    image: 'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Электроника',
    inStock: true,
  },
  {
    id: '4',
    name: 'Фитнес-трекер',
    description: 'Легкий фитнес-трекер для ежедневного мониторинга активности.',
    price: 3500,
    image: 'https://images.pexels.com/photos/1153481/pexels-photo-1153481.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Спорт',
    inStock: true,
  },
];

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(initialProducts);
      localStorage.setItem('products', JSON.stringify(initialProducts));
    }
  }, []);

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: Date.now().toString(),
    };
    const updatedProducts = [...products, newProduct];
    setProducts(updatedProducts);
    localStorage.setItem('products', JSON.stringify(updatedProducts));
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    const updatedProducts = products.map(product =>
      product.id === id ? { ...product, ...updates } : product
    );
    setProducts(updatedProducts);
    localStorage.setItem('products', JSON.stringify(updatedProducts));
  };

  const deleteProduct = (id: string) => {
    const updatedProducts = products.filter(product => product.id !== id);
    setProducts(updatedProducts);
    localStorage.setItem('products', JSON.stringify(updatedProducts));
  };

  return (
    <ProductContext.Provider value={{
      products,
      addProduct,
      updateProduct,
      deleteProduct,
    }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
}