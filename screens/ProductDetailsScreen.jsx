// screens/ProductDetailsScreen.jsx
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Layout from '../components/Layout';

export default function ProductDetailsScreen({ navigation }) {
  return (
    <Layout navigation={navigation}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>All Products</Text>

        <View style={styles.row}>
          <TouchableOpacity 
            style={styles.card}
            onPress={() => navigation.navigate('ProductsScreen')}
          >
            <View style={styles.imageContainer}>
              <Image source={require('../assets/tulips.png')} style={styles.image} />
            </View>
            <Text style={styles.name}>Pink Tulips Bouquet</Text>
            <Text style={styles.price}>₱1200.00</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.card}
            onPress={() => navigation.navigate('ProductsScreen')}
          >
            <View style={styles.imageContainer}>
              <Image source={require('../assets/tangled.png')} style={styles.image} />
            </View>
            <Text style={styles.name}>Tangled Inspired Bouquet</Text>
            <Text style={styles.price}>₱380.00</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity 
            style={styles.card}
            onPress={() => navigation.navigate('ProductsScreen')}
          >
            <View style={styles.imageContainer}>
              <Image source={require('../assets/clamp.png')} style={styles.image} />
            </View>
            <Text style={styles.name}>Blue Clamp Bouquet</Text>
            <Text style={styles.price}>₱250.00</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.card}
            onPress={() => navigation.navigate('ProductsScreen')}
          >
            <View style={styles.imageContainer}>
              <Image source={require('../assets/roses.png')} style={styles.image} />
            </View>
            <Text style={styles.name}>Romantic Rose Bouquet</Text>
            <Text style={styles.price}>₱750.00</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.rowSingle}>
          <TouchableOpacity 
            style={styles.card}
            onPress={() => navigation.navigate('ProductsScreen')}
          >
            <View style={styles.imageContainer}>
              <Image source={require('../assets/sunflower.png')} style={styles.image} />
            </View>
            <Text style={styles.name}>Sunflower Mix Bouquet</Text>
            <Text style={styles.price}>₱1100.00</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </Layout>
  );
}

const styles = StyleSheet.create({
  title: {
    textAlign: 'center',
    fontFamily: 'Fredoka_700Bold',
    fontSize: 40,
    fontWeight: 'bold',
    color: '#E91E63',
    marginBottom: 20,
    marginTop: 15,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    marginBottom: 15,
    gap: 10, 
  },
  rowSingle: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 0,
    paddingBottom: 10,
    width: '48%', 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  imageContainer: {
    width: '100%',
    height: 180, 
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    overflow: 'hidden',
    marginBottom: 8,
    backgroundColor: '#f5f5f5',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  name: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 5,
    paddingHorizontal: 8,
    fontFamily: 'Fredoka_700Bold',
  },
  price: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#E91E63',
    paddingHorizontal: 8,
    fontFamily: 'Fredoka_700Bold',
  },
});