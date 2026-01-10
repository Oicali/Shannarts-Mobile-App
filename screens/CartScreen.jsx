import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import React, { useState } from "react";

export default function CartScreen({ navigation }) {
  const [quantity, setQuantity] = useState(1);
  const price = 480;
  const subtotal = price * quantity;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                      <Image source={require('../assets/back.png')} style={styles.backIcon} />
                </TouchableOpacity>
        <Text style={styles.headerTitle}>My Cart</Text>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.selectAllContainer}>
        <Image
          source={require("../assets/unchecked.png")}
          style={styles.checkboxImage}
        />
        <Text style={styles.selectAllText}>Select All</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.itemList}>
        <Image
          source={require("../assets/unchecked.png")}
          style={styles.checkboxImage}
        />
        <Image
          source={require("../assets/tulips.png")}
          style={styles.itemImage}
        />
        <View style={styles.itemDetails}>
          <Text style={styles.itemName}>Pink Tulips Bouquet</Text>
          <Text style={styles.itemPrice}>₱{price.toFixed(2)}</Text>
        </View>

        <View style={styles.quantityContainer}>
          <TouchableOpacity
            style={styles.qtyButton}
            onPress={() => setQuantity(Math.max(1, quantity - 1))}
          >
            <Text style={styles.qtyText}>−</Text>
          </TouchableOpacity>

          <Text style={styles.qtyNumber}>{quantity}</Text>

          <TouchableOpacity
            style={styles.qtyButton}
            onPress={() => setQuantity(quantity + 1)}
          >
            <Text style={styles.qtyText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.deleteButton}>
          <Text style={styles.deleteText}>Delete Selected</Text>
        </TouchableOpacity>

        <View style={styles.subtotalContainer}>
          <Text style={styles.subtotal}>
            Subtotal ({quantity} item{quantity > 1 ? "s" : ""}):{" "}
          </Text>
          <Text style={styles.subtotalPrice}>₱{subtotal.toFixed(2)}</Text>
        </View>

        <TouchableOpacity
          style={styles.checkoutButton}
          onPress={() => navigation.navigate("Checkout")}
        >
          <Text style={styles.checkoutText}>Proceed to Checkout</Text>
        </TouchableOpacity>

        <View style={styles.bottomNav}>
          <TouchableOpacity
            style={styles.navItem}
            onPress={() => navigation.navigate("ProductDetailsScreen")}
          >
            <Image
              source={require("../assets/shop.png")}
              style={styles.navIcon}
            />
            <Text style={styles.navText}>SHOP</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => navigation.navigate("Cart")}
          >
            <Image
              source={require("../assets/cart.png")}
              style={styles.navIcon}
            />
            <Text style={styles.navText}>CART</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => navigation.navigate("Profile")}
          >
            <Image
              source={require("../assets/me.png")}
              style={styles.navIcon}
            />
            <Text style={styles.navText}>ME</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    backgroundColor: "#810947",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  backButton: {
    padding: 5,
    width: 40,
  },
  backButtonText: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
  },
  headerTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    flex: 1,
    textAlign: "center",
  },
  headerSpacer: {
    width: 40,
  },

  selectAllContainer: {
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  checkboxImage: { height: 20, width: 20 },
  selectAllText: { fontSize: 16, fontWeight: "500", marginHorizontal: 10 },
  divider: { height: 2, backgroundColor: "#D9D9D9" },
  itemList: { flexDirection: "row", alignItems: "center", padding: 20 },
  itemImage: { width: 100, height: 100, marginHorizontal: 10, borderRadius: 8 },
  itemDetails: { flex: 1, justifyContent: "center" },
  itemName: { fontSize: 18, fontWeight: "bold" },
  itemPrice: {
    fontSize: 16,
    color: "#ff0f73",
    marginTop: 4,
    fontWeight: "bold",
  },

  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  qtyButton: {
    backgroundColor: "#fff",
    width: 30,
    height: 30,
    borderColor: "#ff0f73",
    borderWidth: 2,
    borderRadius: 50,
  },
  qtyText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
  },
  qtyNumber: {
    fontSize: 18,
    marginHorizontal: 12,
    fontWeight: "600",
    backgroundColor: "#eee",
    width: 50,
    paddingVertical: 7,
    textAlign: "center",
    borderRadius: 5,
  },

  actions: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: 20,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
  },

  deleteButton: {
    padding: 12,
    marginHorizontal: 20,
    backgroundColor: "#c15b75",
    opacity: 0.69,
    borderRadius: 8,
    marginBottom: 12,
  },
  deleteText: {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
    color: "white",
  },
  subtotalContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    marginHorizontal: 20,
  },
  subtotal: { fontSize: 16 },
  subtotalPrice: { fontSize: 16, fontWeight: "bold", color: "#ff0f73" },
  checkoutButton: {
    backgroundColor: "#ff0f73",
    padding: 14,
    borderRadius: 8,
    marginHorizontal: 20,
    marginBottom: 20,
  },
  checkoutText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },

  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#810947",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
  },
  navItem: {
    alignItems: "center",
  },
  navIcon: {
    width: 32,
    height: 32,
    resizeMode: "contain",
    marginBottom: 5,
  },
  navText: {
    fontSize: 13,
    color: "#fff",
    fontFamily: "Times New Roman",
  },
});
