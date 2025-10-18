import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useProductStore, Product } from './../store/useProductStore';
import Toast from 'react-native-toast-message';

const ProductDetails = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { products, cart, addToCart, increaseQuantity, decreaseQuantity } = useProductStore();

  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const found = products.find(p => p.id === Number(id));
    if (found) {
      setProduct(found);
      const inCart = cart.find(c => c.id === found.id);
      if (inCart) setQuantity(inCart.quantity || 1);
    }
  }, [id, products, cart]);

  if (!product) return <Text style={styles.loading}>Loading...</Text>;

  const handleAddToCart = () => {
    addToCart({ ...product, quantity });
    Toast.show({ type: 'success', text1: 'Added to cart' });
  };

  const handleIncrease = () => {
    setQuantity(prev => prev + 1);
    increaseQuantity(product.id);
    Toast.show({ type: 'info', text1: 'Quantity increased' });
  };

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
      decreaseQuantity(product.id);
      Toast.show({ type: 'info', text1: 'Quantity decreased' });
    }
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <Image source={{ uri: product.thumbnail }} style={styles.image} />
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.category}>{product.category}</Text>
      <Text style={styles.price}>${product.price}</Text>
      <Text style={styles.description}>{product.description}</Text>

      <View style={styles.qtyContainer}>
        <TouchableOpacity style={styles.qtyBtn} onPress={handleDecrease}>
          <Text style={styles.qtyText}>-</Text>
        </TouchableOpacity>

        <Text style={styles.qtyValue}>{quantity}</Text>

        <TouchableOpacity style={styles.qtyBtn} onPress={handleIncrease}>
          <Text style={styles.qtyText}>+</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.addBtn} onPress={handleAddToCart}>
        <Text style={styles.addBtnText}>Add to Cart</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default ProductDetails;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8f9fa' },
  loading: { textAlign: 'center', marginTop: 50 },
  backBtn: { marginBottom: 10 },
  backText: { color: '#1e86afff', fontSize: 16 },
  image: { width: '100%', height: 300, borderRadius: 12, marginBottom: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 4 },
  category: { fontSize: 14, color: '#6c757d', marginBottom: 8 },
  price: { fontSize: 20, fontWeight: '700', color: '#1e86afff', marginBottom: 12 },
  description: { fontSize: 14, color: '#495057', marginBottom: 16 },
  qtyContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  qtyBtn: { width: 36, height: 36, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#ddd', borderRadius: 8 },
  qtyText: { fontSize: 18, fontWeight: '700' },
  qtyValue: { marginHorizontal: 16, fontSize: 16, fontWeight: '600' },
  addBtn: { backgroundColor: '#1e86afff', paddingVertical: 14, borderRadius: 10, alignItems: 'center', marginBottom: 20 },
  addBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
