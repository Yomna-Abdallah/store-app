import React, { useEffect, useState } from 'react';
import { FlatList, View, Text, Image, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { useProductStore } from '../store/useProductStore';
import { useRouter } from 'expo-router';
import Toast from 'react-native-toast-message';

const Product = () => {
  const { products, getAll, addToCart } = useProductStore();
  const router = useRouter();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    getAll();
  }, []);

  
  useEffect(() => {
    const cats = Array.from(new Set(products.map(p => p.category)));
    setCategories(cats);
  }, [products]);

  // filter + search
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Image source={{ uri: item.thumbnail }} style={styles.image} />
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.price}>${item.price}</Text>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => {
          addToCart(item);
          Toast.show({ type: 'success', text1: 'Added to cart' });
        }}
      >
        <Text style={styles.btnText}>Add to Cart</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.btnDetails}
        onPress={() => router.push(`/productDetails/${item.id}`)}
      >
        <Text style={styles.btnText}>View Details</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={{ flex: 1, padding: 10 }}>
      {/* Search Input */}
      <TextInput
        style={styles.searchInput}
        placeholder="Search products..."
        value={search}
        onChangeText={setSearch}
      />

      {/* Filter Buttons */}
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[
            styles.filterBtn,
            selectedCategory === null && styles.filterBtnActive
          ]}
          onPress={() => setSelectedCategory(null)}
        >
          <Text style={styles.filterText}>All</Text>
        </TouchableOpacity>

        {categories.map(cat => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.filterBtn,
              selectedCategory === cat && styles.filterBtnActive
            ]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text style={styles.filterText}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        numColumns={2}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

export default Product;

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 8,
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  image: { width: 120, height: 120, borderRadius: 8, marginBottom: 8 },
  title: { fontSize: 14, fontWeight: '600', textAlign: 'center', marginBottom: 4 },
  price: { fontSize: 14, fontWeight: 'bold', color: '#1e86afff', marginBottom: 8 },
  btn: { backgroundColor: '#1e86afff', paddingVertical: 6, paddingHorizontal: 14, borderRadius: 8 },
  btnText: { color: '#fff', fontWeight: '600', fontSize: 12 },
  btnDetails:{ marginTop: 6, backgroundColor: '#6c757d', paddingVertical: 6, paddingHorizontal: 14, borderRadius: 8  },
  searchInput: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 8, marginBottom: 10 },
  filterContainer: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 10 },
  filterBtn: { borderWidth: 1, borderColor: '#1e86afff', borderRadius: 12, paddingVertical: 4, paddingHorizontal: 10, marginRight: 6, marginBottom: 6 },
  filterBtnActive: { backgroundColor: '#d2ddffff' },
  filterText: { color: '#1e86afff', fontWeight: '600' },
});
