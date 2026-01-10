import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import React, { useState } from "react";

export default function CheckoutScreen({ navigation }) {
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const price = 480;
  const quantity = 3;
  const subtotal = 1440;
  const deliveryFee = 50;
  const total = subtotal + deliveryFee;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Image source={require('../assets/back.png')} style={styles.backIcon} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <View style={styles.addressHeader}>
            <View style={styles.addressLeft}>
              <Image
                source={require("../assets/images/Location.png")}
                style={styles.locationIcon}
              />
              <Text style={styles.addressName}>Jerome Gopela, 09765445567</Text>
            </View>
            <TouchableOpacity>
              <Text style={styles.editButton}>Edit</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.addressText}>
            123 Mabini Street, Brgy. San Isidro
          </Text>
          <Text style={styles.addressText}>
            Quezon City, Metro Manila Philippines, 1103
          </Text>
        </View>

        <View style={styles.productSection}>
          <View style={styles.productCard}>
            <Image
              source={require("../assets/tulips.png")}
              style={styles.productImage}
            />
            <View style={styles.productInfo}>
              <Text style={styles.productName}>Pink Tulips Bouquet</Text>
              <Text style={styles.productPrice}>₱{price.toFixed(2)}</Text>
              <View style={styles.quantityContainer}>
                <TouchableOpacity style={styles.qtyButton}>
                  <Text style={styles.qtyText}>−</Text>
                </TouchableOpacity>
                <Text style={styles.qtyNumber}>{quantity}</Text>
                <TouchableOpacity style={styles.qtyButton}>
                  <Text style={styles.qtyText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Methods</Text>

          <View style={styles.paymentCard}>
            <TouchableOpacity
              style={styles.paymentOption}
              onPress={() => setPaymentMethod("cod")}
            >
              <View style={styles.paymentLeft}>
                <Image
                  source={require("../assets/images/Stack of Money.png")}
                  style={styles.iconImage}
                />
                <View>
                  <Text style={styles.paymentTitle}>Cash on Delivery(COD)</Text>
                  <Text style={styles.paymentSubtitle}>
                    Pay cash when your order arrives.
                  </Text>
                </View>
              </View>
              <View
                style={[
                  styles.radioButton,
                  paymentMethod === "cod" && styles.radioSelected,
                ]}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.paymentOption}
              onPress={() => setPaymentMethod("card")}
            >
              <View style={styles.paymentLeft}>
                <Image
                  source={require("../assets/images/Credit Card.png")}
                  style={styles.iconImage}
                />
                <View>
                  <Text style={styles.paymentTitle}>Credit/Debit Card</Text>
                  <Text style={styles.paymentSubtitle}>
                    Pay instantly online using your bank card.
                  </Text>
                </View>
              </View>
              <View
                style={[
                  styles.radioButton,
                  paymentMethod === "card" && styles.radioSelected,
                ]}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.paymentOption}
              onPress={() => setPaymentMethod("ewallet")}
            >
              <View style={styles.paymentLeft}>
                <Image
                  source={require("../assets/images/Cryptocurrency Wallet.png")}
                  style={styles.iconImage}
                />
                <View>
                  <Text style={styles.paymentTitle}>E-Wallet</Text>
                  <Text style={styles.paymentSubtitle}>
                    Pay online fast and safe without cash
                  </Text>
                </View>
              </View>
              <View
                style={[
                  styles.radioButton,
                  paymentMethod === "ewallet" && styles.radioSelected,
                ]}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Details</Text>

          <View style={styles.detailCard}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Subtotal</Text>
              <Text style={styles.detailValue}>₱{subtotal.toFixed(2)}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Delivery Fee</Text>
              <Text style={styles.detailValue}>₱{deliveryFee.toFixed(2)}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.detailRow}>
              <Text style={styles.totalLabel}>Total Payment</Text>
              <Text style={styles.totalValue}>₱{total.toFixed(2)}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.placeOrderButton}
          onPress={() => {
            alert(`Order placed with ${paymentMethod}`);
            navigation.navigate("ProductDetailsScreen");
          }}
        >
          <Text style={styles.placeOrderText}>Place Order</Text>
          <Text style={styles.buttonPrice}>₱{total.toFixed(2)}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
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
  content: {
    flex: 1,
    paddingBottom: 80,
  },
  section: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  addressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  addressLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  locationIcon: {
    width: 24,
    height: 24,
    marginRight: 8,
  },
  addressName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  editButton: {
    color: "#ff0f73",
    fontSize: 14,
    fontWeight: "600",
  },
  addressText: {
    fontSize: 13,
    color: "#666",
    marginVertical: 2,
    marginLeft: 32,
  },
  productSection: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  productCard: {
    flexDirection: "row",
    alignItems: "center",
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#ff0f73",
    marginBottom: 8,
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  qtyButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "#ff0f73",
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  qtyText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ff0f73",
  },
  qtyNumber: {
    fontSize: 14,
    fontWeight: "600",
    marginHorizontal: 10,
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 12,
  },
  paymentCard: {
    backgroundColor: "#f9f9f9",
    paddingHorizontal: 12,
    borderRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },

  paymentOption: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    margin: 0,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  paymentLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  paymentTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 2,
  },
  paymentSubtitle: {
    fontSize: 12,
    color: "#999",
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#ddd",
  },
  radioSelected: {
    borderColor: "#810947",
    backgroundColor: "#810947",
  },
  detailCard: {
    backgroundColor: "#f9f9f9",
    padding: 12,
    borderRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },

  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 8,
  },
  detailLabel: {
    fontSize: 14,
    color: "#666",
  },
  detailValue: {
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  totalValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#ff0f73",
  },
  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 8,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
  },
  placeOrderButton: {
    backgroundColor: "#ff0f73",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  placeOrderText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  buttonPrice: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  iconImage: {
    width: 32,
    height: 32,
    marginRight: 10,
    resizeMode: "contain",
  },
});
