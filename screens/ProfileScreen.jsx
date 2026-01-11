import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function ProfileScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
       <View style={styles.header}>
              <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                            <Image source={require('../assets/back.png')} style={styles.backIcon} />
                      </TouchableOpacity>
              <Text style={styles.headerTitle}>My Cart</Text>
              <View style={styles.headerSpacer} />
            </View>
      {/* Profile Section */}
      <View style={styles.profileSection}>
        <Image
          source={require('../assets/Jerome.png')}
          style={styles.profileImage}
        />
        <Text style={styles.name}>Jerome Gopela</Text>
        <Text style={styles.email}>jeromegopela@gmail.com</Text>
      </View>

      <View style={styles.divider} />

      {/* My Purchases Section  */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>My Purchases</Text>
        <View style={styles.divider2} />
        <View style={styles.purchaseRow}>
  {[
    { label: 'To Pay', icon: require('../assets/pay.png') },
    { label: 'To Ship', icon: require('../assets/ship.png') },
    { label: 'To Receive', icon: require('../assets/receive.png') },
    { label: 'To Rate', icon: require('../assets/rate.png') },
  ].map((item, index) => (
    <TouchableOpacity key={index} style={styles.purchaseItem}>
      <Image source={item.icon} style={styles.icon} />
      <Text style={styles.purchaseText}>{item.label}</Text>
    </TouchableOpacity>
  ))}
</View>
<View style={styles.divider3} />
      </View>

     

      <View>
      <TouchableOpacity>
            <Text style={styles.historyText} >
              View Purchase History
            </Text>
          </TouchableOpacity>
      </View>
      

      <View style={styles.divider} />

      {/* Profile & Settings Section */}
      <View style={styles.section2}>
        <Text style={styles.sectionTitle}>Profile & Settings</Text>
        <View style={styles.divider2} />
        <View style={styles.purchaseRow}>
  {[
    { label: 'Change Profile', icon: require('../assets/ChangeProfile.png') },
    { label: 'Change Password', icon: require('../assets/ChangePassword.png') },
    { label: 'Change Username', icon: require('../assets/ChangeUser.png') },
  ].map((item, index) => (
    <TouchableOpacity key={index} style={styles.purchaseItem}>
      <Image source={item.icon} style={styles.icon} />
      <Text style={styles.purchaseText}>{item.label}</Text>
    </TouchableOpacity>
  ))}
</View>

      </View>

      <View style={styles.divider} />

      {/* Support Section */}
      <View style={styles.section2}>
        <Text style={styles.sectionTitle}>Support</Text>
        <View style={styles.divider2} />


        <View style={styles.row}>
      <Image source={require('../assets/Location.png')} style={styles.icon2} />
      <Text style={styles.text2}>Dasmariñas City Cavite</Text>
    </View>
    <View style={styles.row}>
      <Image source={require('../assets/phone.png')} style={styles.icon2} />
      <Text style={styles.text2}>09981915441</Text>
    </View>
    <View style={styles.row}>
      <Image source={require('../assets/Facebook.png')} style={styles.icon2} />
      <Text style={styles.text2}>ShannArts</Text>
    </View>
    <View style={styles.row}>
      <Image source={require('../assets/email.png')} style={styles.icon2} />
      <Text style={styles.text2}>shannarts05@gmail.com</Text>
    </View>

    

        
      </View>
      

      <View style={styles.divider} />
      
      
 
   


      <View style={styles.LogOutSection}>
      {/* Log Out Button */}
      <TouchableOpacity style={styles.logoutButton}
       onPress={() => navigation.navigate("Home")}>
        <Text style={styles.logoutText}>Log Out</Text>
        
         
      </TouchableOpacity>
      </View>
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
    </ScrollView>


    
  );
}

const styles = StyleSheet.create({
  container: {
   
    backgroundColor: '#FEF2F4', // Light pink background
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
  profileSection: {
    alignItems: 'center',
   
    backgroundColor: '#F8DDE3',
    padding: 20,
    borderRadius: 10,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  email: {
    fontSize: 14,
    color: 'gray',
  },
  divider: {
    width:"100%",
    height: 6,
    backgroundColor: '#D9D9D9',
   
  },
  divider2: {
    width:"100%",
    height: 2,
    backgroundColor: '#D9D9D9',
   
  },
  divider3: {
    width:"100%",
    height: 4,
    backgroundColor: '#D9D9D9',
   
  },
  section: {
    backgroundColor: '#fff',
   
    
    marginBottom: 10,
  },
  section2: {
    backgroundColor: '#fff',
   
  
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
    marginTop: 5,
    marginBottom: 5,
  },
  purchaseRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  purchaseItem: {
    flex: 1,
    alignItems: 'center',
    padding: 10,
  },
  purchaseText: {
    fontSize: 14,
  },
  historyButton: {
    marginTop: 10,
    alignSelf: 'center',
    backgroundColor: '#F8DDE3',
    padding: 10,
    width: "100%",
    borderRadius: 5,
  },
  historyText: {
    fontWeight: 'bold',
    alignSelf: 'center',
    fontSize: 20,
    color: '#333',
    marginTop: 10,
    marginBottom: 20,
    textDecorationLine: 'underline',


  },
  settingItem: {
    paddingVertical: 8,
  },
  settingText: {
    fontSize: 14,
    color: '#007bff',
  },
  supportText: {
    fontSize: 14,
    marginBottom: 4,
  },
  LogOutSection: {
    alignItems: 'center',
    width:"100%",
  },
  logoutButton: {
    width:"50%",
    backgroundColor: '#F37493',
    
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
     marginBottom: 6,
  },
  logoutText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',   
    alignItems: 'center',   
    marginVertical: 10,
    
  },
  icon2: {
    width: 25,
    height: 25,
    marginLeft: 20,
    marginRight: 20,        
    resizeMode: 'contain',
  },
  text2: {
   
    fontSize: 15,
    color: '#333',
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
