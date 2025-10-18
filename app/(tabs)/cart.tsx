import React from "react";
import { View, Text, Image, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import { useProductStore } from "../store/useProductStore";
import Toast from "react-native-toast-message";

const Cart = () => {
  const { cart, deleteCart, increaseQuantity, decreaseQuantity, clearCart } = useProductStore();

  const totalPrice = cart.reduce((total, item) => total + item.price * (item.quantity || 1), 0);

  return (
    <View style={styles.container}>
      {cart.length === 0 ? (
        <Text style={styles.emptyText}>🛒 Your cart is empty</Text>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Image source={{ uri: item.thumbnail }} style={styles.image} />
                <View style={styles.details}>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.price}>${item.price}</Text>

                  <View style={styles.row}>
                    <TouchableOpacity
                      style={styles.qtyBtn}
                      onPress={() => {
                        decreaseQuantity(item.id);
                        Toast.show({ type: "info", text1: "Quantity decreased" });
                      }}
                    >
                      <Text style={styles.qtyText}>-</Text>
                    </TouchableOpacity>

                    <Text style={styles.qtyValue}>{item.quantity}</Text>

                    <TouchableOpacity
                      style={styles.qtyBtn}
                      onPress={() => {
                        increaseQuantity(item.id);
                        Toast.show({ type: "success", text1: "Quantity increased" });
                      }}
                    >
                      <Text style={styles.qtyText}>+</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.deleteBtn}
                      onPress={() => {
                        deleteCart(item.id);
                        Toast.show({ type: "error", text1: "Item removed" });
                      }}
                    >
                      <Text style={styles.deleteText}>🗑</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )}
          />

          <View style={styles.footer}>
            <Text style={styles.totalText}>Total: ${totalPrice.toFixed(2)}</Text>
            <TouchableOpacity
              style={styles.clearBtn}
              onPress={() => {
                clearCart();
                Toast.show({ type: "error", text1: "Cart cleared" });
              }}
            >
              <Text style={styles.clearText}>Clear All</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
};

export default Cart;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#f4f4f4" },
  emptyText: { textAlign: "center", marginTop: 50, fontSize: 16, color: "#555" },
  card: { flexDirection: "row", backgroundColor: "#fff", padding: 10, marginBottom: 10, borderRadius: 10, elevation: 2 },
  image: { width: 70, height: 70, borderRadius: 8 },
  details: { flex: 1, marginLeft: 10 },
  title: { fontSize: 14, fontWeight: "bold" },
  price: { fontSize: 14, fontWeight: "600", color: "#1e86afff", marginBottom: 5 },
  row: { flexDirection: "row", alignItems: "center", marginTop: 5 },
  qtyBtn: { width: 28, height: 28, borderWidth: 1, borderColor: "#ddd", justifyContent: "center", alignItems: "center", borderRadius: 6 },
  qtyText: { fontSize: 16, fontWeight: "bold" },
  qtyValue: { marginHorizontal: 10, fontSize: 16, fontWeight: "600" },
  deleteBtn: { marginLeft: "auto", padding: 5 },
  deleteText: { fontSize: 18 },
  footer: { padding: 15, backgroundColor: "#fff", borderRadius: 10, marginTop: 10, elevation: 3 },
  totalText: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  clearBtn: { backgroundColor: "#d9534f", padding: 10, borderRadius: 8 },
  clearText: { color: "#fff", textAlign: "center", fontWeight: "600" },
});
