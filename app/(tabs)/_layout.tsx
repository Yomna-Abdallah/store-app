import FontAwesome from '@expo/vector-icons/FontAwesome';
import Feather from '@expo/vector-icons/Feather';
import { Tabs } from 'expo-router';
import React from 'react';
import { useProductStore } from '../store/useProductStore';
import Toast from "react-native-toast-message";

const _layout = () => {
  const cart = useProductStore(state => state.cart);
  const totalItems = cart.reduce((total, item) => total + (item.quantity || 1), 0);

  return (
    <>
      <Tabs screenOptions={{ tabBarActiveTintColor: 'blue' }}>
        <Tabs.Screen
          name='product'
          options={{
            tabBarIcon: ({ color }) => (
              <Feather name="shopping-bag" size={18} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name='cart'
          options={{
            tabBarBadge: totalItems > 0 ? totalItems : undefined,
            tabBarIcon: ({ color }) => (
              <FontAwesome name="cart-arrow-down" size={18} color={color} />
            ),
          }}
        />
      </Tabs>
      <Toast position="top" topOffset={50} />
    </>
  );
};

export default _layout;
