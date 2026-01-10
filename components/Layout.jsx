// components/Layout.jsx
import { View, Text, TextInput, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function Layout({ children, navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.topNav}>
        <Image source={require('../assets/logo.png')} style={styles.logo} />
        <View style={styles.searchContainer}>
          <TextInput
            placeholder=""
            placeholderTextColor="#999"
            style={styles.searchBar}
          />
          <Image source={require('../assets/search.png')} style={styles.searchIcon} />
        </View>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {children}
      </ScrollView>

      <View style={styles.bottomNav}>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => navigation.navigate('ProductDetailsScreen')}
        >
          <Image source={require('../assets/shop.png')} style={styles.navIcon} />
          <Text style={styles.navText}>SHOP</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => navigation.navigate('Cart')}
        >
          <Image source={require('../assets/cart.png')} style={styles.navIcon} />
          <Text style={styles.navText}>CART</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => navigation.navigate('Profile')}
        >
          <Image source={require('../assets/me.png')} style={styles.navIcon} />
          <Text style={styles.navText}>ME</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  
  topNav: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#810947',
    paddingHorizontal: 10,
    paddingVertical: 10,
    paddingTop: 40, 
  },
  logo: {
    width: 143,
    height:45,
    resizeMode: 'contain',
    marginRight: 10,
    marginTop: -25,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    backgroundColor: '#F6F6E9',
    borderRadius: 20,
    paddingHorizontal: 10,
    height: 35,
    marginTop: -25,
  },
  searchBar: {
    flex: 1,
    paddingHorizontal: 8,
    color: '#000',
  },
  searchIcon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    marginLeft: 8,
  },

  content: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 20,
  },

  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#810947',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  navItem: {
    alignItems: 'center',
  },
  navIcon: {
    width: 32,
    height: 32,
    resizeMode: 'contain',
    marginBottom: 5,
  },
  navText: {
  fontSize: 13,
  color: '#fff',
  fontFamily: 'Times New Roman',
}

});