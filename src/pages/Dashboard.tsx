import React, { useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { AnalyticsCharts } from '@/components/AnalyticsCharts';
import { ProductCatalog } from '@/components/ProductCatalog';
import { ShoppingCart } from '@/components/ShoppingCart';
import { OrderHistory } from '@/components/OrderHistory';
import { useToast } from '@/hooks/use-toast';
import { Routes, Route, Navigate } from 'react-router-dom';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  category: string;
  image: string;
  inStock: boolean;
  description: string;
}

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  category: string;
}

const Dashboard: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { toast } = useToast();

  const handleAddToCart = (product: Product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        toast({
          title: "Cart Updated",
          description: `Updated ${product.name} quantity in cart.`,
        });
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        toast({
          title: "Added to Cart",
          description: `${product.name} has been added to your cart.`,
        });
        return [...prevItems, {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          image: product.image,
          category: product.category,
        }];
      }
    });
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    if (quantity === 0) {
      handleRemoveItem(id);
      return;
    }

    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (id: number) => {
    setCartItems(prevItems => {
      const item = prevItems.find(item => item.id === id);
      if (item) {
        toast({
          title: "Item Removed",
          description: `${item.name} has been removed from your cart.`,
          variant: "destructive",
        });
      }
      return prevItems.filter(item => item.id !== id);
    });
  };

  const handleCheckout = () => {
    toast({
      title: "Checkout Successful!",
      description: `Order placed successfully for ${cartItems.length} items.`,
      variant: "default",
    });
    setCartItems([]);
  };

  return (
    <DashboardLayout>
      <Routes>
        <Route path="/" element={<AnalyticsCharts />} />
        <Route 
          path="/products" 
          element={<ProductCatalog onAddToCart={handleAddToCart} />} 
        />
        <Route 
          path="/cart" 
          element={
            <ShoppingCart 
              items={cartItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onCheckout={handleCheckout}
            />
          } 
        />
        <Route path="/orders" element={<OrderHistory />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </DashboardLayout>
  );
};

export default Dashboard;