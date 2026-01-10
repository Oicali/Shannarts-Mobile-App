// screens/ProductsScreen.jsx
import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function ProductsScreen({ navigation }) {
  const [quantity, setQuantity] = useState(1);

  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
      <Image source={require('../assets/back.png')} style={styles.backIcon} />
    </TouchableOpacity>
        <Text style={styles.headerTitle}>Product Details</Text>
        <TouchableOpacity style={styles.cartButton} onPress={() => navigation.navigate("Cart")}>
          <Image source={require('../assets/cart.png')} style={styles.cartIcon}  />
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>1</Text>
          </View>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
  <View style={styles.topSection}>
    <View style={styles.imageCarouselContainer}>
      <TouchableOpacity style={styles.carouselArrowLeft}>
        <Image source={require('../assets/left.png')} style={styles.arrowIcon} />
      </TouchableOpacity>
      
      <View style={styles.mainImageWrapper}>
        <Image source={require('../assets/tulip.png')} style={styles.mainImage} />
      </View>
      
      <TouchableOpacity style={styles.carouselArrowRight}>
        <Image source={require('../assets/right.png')} style={styles.arrowIcon} />
      </TouchableOpacity>
      
      <View style={styles.dotsContainer}>
        <View style={[styles.dot, styles.dotActive]} />
        <View style={styles.dot} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>
      </View>
    </View> 

        {/* Thumbnail ss */}
        <View style={styles.thumbnailContainer}>
          <View style={[styles.thumbnail, styles.thumbnailActive, { width: 80, height: 80 }]}>
          <Image source={require('../assets/tulip.png')} style={styles.thumbnailImage} />
        </View>
          <View style={styles.thumbnail}>
            <Image source={require('../assets/tulips.png')} style={styles.thumbnailImage} />
          </View>
          <View style={styles.thumbnail}>
            <Image source={require('../assets/tulips.png')} style={styles.thumbnailImage} />
          </View>
          <View style={styles.thumbnail}>
            <Image source={require('../assets/tulips.png')} style={styles.thumbnailImage} />
          </View>
        </View>

        {/* Product Info */}
        <Text style={styles.productTitle}>Pink Tulips Bouquet</Text>
        
        <View style={styles.ratingRow}>
          <Text style={styles.stars}>⭐⭐⭐⭐⭐</Text>
          <Text style={styles.ratingText}>(4.5)</Text>
          <Text style={styles.soldText}>57 sold</Text>
        </View>

        <Text style={styles.price}>₱480.00</Text>

        <Text style={styles.description}>
          A soft and charming bouquet of pink tulips flower, giving off a sweet and cozy vibe perfect for showing affection and care.
        </Text>

        <Text style={styles.quantityLabel}>Quantity</Text>
        <View style={styles.quantityRow}>
          <TouchableOpacity style={styles.qtyButton} onPress={decreaseQuantity}>
            <Text style={styles.qtyButtonText}>−</Text>
          </TouchableOpacity>
          <View style={styles.qtyDisplay}>
            <Text style={styles.qtyNumber}>{quantity}</Text>
          </View>
          <TouchableOpacity style={styles.qtyButton} onPress={increaseQuantity}>
            <Text style={styles.qtyButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.addToCartButton} onPress={() => navigation.navigate("Cart")}> 
            <Image source={require('../assets/cart.png')} style={styles.buttonIcon} />
            <Text style={styles.addToCartText}>Add to Cart</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.buyNowButton} onPress={() => navigation.navigate("Checkout")}>
            <Text style={styles.buyNowText}>Buy Now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#810947',
    paddingHorizontal: 20,
    paddingVertical: 12,
    paddingTop: 10,
  },
  backButton: {
    padding: 5,
  },
  backArrow: {
    fontSize: 32,
    color: '#fff',
    fontWeight: 'bold',
  },
  backButton: {
  padding: 5,
},
backIcon: {
  width: 30,
  height: 30,
  resizeMode: 'contain',
},
  headerTitle: {
    fontSize: 20,
    color: '#fff',
    fontFamily: 'Fredoka_700Bold',
    fontWeight: 'bold',
  },
  cartButton: {
    position: 'relative',
    padding: 5,
  },
  cartIcon: {
    width: 28,
    height: 28,
    tintColor: '#fff',
    resizeMode: 'contain',
  },
  cartBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#FF1493',
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  content: {
  flex: 1,
  paddingHorizontal: 30,
},
  imageCarouselContainer: {
  backgroundColor: '#fff',
  paddingVertical: 15,
  paddingHorizontal: 20,
  marginHorizontal: 40,
  marginTop: 10,
  borderRadius: 35,
  position: 'relative',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.15,
  shadowRadius: 10,
  elevation: 8,
},
  mainImageWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainImage: {
    width: width - 150,
    height: width - 150,
    resizeMode: 'contain',
    transform: [{ scale: 1.3 }],
  },
  carouselArrowLeft: {
  position: 'absolute',
  left: 10,
  top: '50%',
  transform: [{ translateY: -22 }],
  zIndex: 10,
  padding: 10, 
  justifyContent: 'center',
  alignItems: 'center',
 
},
carouselArrowRight: {
  position: 'absolute',
  right: 10,
  top: '50%',
  transform: [{ translateY: -22 }],
  zIndex: 10,
  padding: 10, 
  justifyContent: 'center',
  alignItems: 'center',
  
},
  carouselArrowText: {
  fontSize: 30,
  color: '#333',
  fontWeight: 'bold',
},
arrowIcon: {
  width: 35,
  height: 35,
  resizeMode: 'contain',
},
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ddd',
    marginHorizontal: 4,
  },
  dotActive: {
    backgroundColor: '#810947',
  },
  thumbnailContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    paddingHorizontal: 5,
    paddingLeft: 5,
    marginTop: 15,
    marginBottom: 20,
  },
  thumbnail: {
    width: 75,
    height: 75,
    borderRadius: 10,
    marginHorizontal: 3,
    borderWidth: 2,
    borderColor: '#ddd',
    overflow: 'hidden',
  },
  thumbnailActive: {
    borderColor: '#FF1493',
    borderWidth: 3,
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  productTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#000',
    paddingHorizontal: 5,
    marginBottom: 8,
    fontFamily: 'Fredoka_700Bold',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 5,
    marginBottom: 8,
  },
  stars: {
    fontSize: 14,
    marginRight: 5,
  },
  ratingText: {
    fontSize: 14,
    color: '#666',
    marginRight: 8,
  },
  soldText: {
    fontSize: 14,
    color: '#666',
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF1493',
    paddingHorizontal: 5,
    marginBottom: 12,
    fontFamily: 'Fredoka_700Bold',
  },
  description: {
    fontSize: 15,
    color: '#000000',
    paddingHorizontal: 5,
    marginBottom: 20,
    lineHeight: 20,
  },
  quantityLabel: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#000',
    paddingHorizontal: 5,
    marginBottom: 10,
    fontFamily: 'Fredoka_700Bold',
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 5,
    marginBottom: 25,
  },
  qtyButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#FF1493',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyButtonText: {
    fontSize: 24,
    color: '#FF1493',
    fontWeight: 'bold',
  },
  qtyDisplay: {
    borderWidth: 2,
    borderColor: '#625952',
    borderRadius: 10,
    paddingHorizontal: 30,
    paddingVertical: 8,
    marginHorizontal: 15,
  },
  qtyNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  buttonRow: {
    flexDirection: 'row',
    paddingHorizontal: 5,
    paddingBottom: 60,
  },
  addToCartButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#FF1493',
    paddingVertical: 15,
    borderRadius: 15,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonIcon: {
    width: 24,
    height: 24,
    tintColor: '#fff',
    marginRight: 8,
    resizeMode: 'contain',
  },
  addToCartText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'Fredoka_700Bold',
  },
  buyNowButton: {
    flex: 1,
    backgroundColor: '#FF1493',
    paddingVertical: 15,
    borderRadius: 15,
    marginLeft: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buyNowText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'Fredoka_700Bold',
  },
  topSection: {
  backgroundColor: '#810947',
  paddingTop: 0, 
  paddingBottom: 30,
  marginBottom: 0,
  marginHorizontal: -30,
},
});