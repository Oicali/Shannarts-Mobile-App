// screens/HomeScreen.jsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ImageBackground,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useFonts, DMSans_400Regular, DMSans_700Bold } from '@expo-google-fonts/dm-sans';

const { width, height } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [focusedField, setFocusedField] = useState('');
  const [password, setPassword] = useState('');

  let [fontsLoaded] = useFonts({
    DMSans_400Regular,
    DMSans_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const maskText = (text) => {
    return '•'.repeat(text.length);
  };

  const getDisplayValue = (text, isVisible) => {
    return isVisible ? text : maskText(text);
  };

  const getInputWrapperStyle = (fieldName) => [
    styles.inputWrapper,
    focusedField === fieldName && styles.inputWrapperFocused,
  ];

  const getInputStyle = (fieldName) => [
    styles.inputField,
    focusedField === fieldName && styles.inputFieldFocused,
  ];

  return (
    <ImageBackground
      source={require('../assets/images/bg.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.wrapper}>
        <Image
          source={require('../assets/images/Title.png')}
          style={styles.logoText}
        />

        <Image
          source={require('../assets/images/explore.png')}
          style={styles.exploreImage}
        />

        <Text style={styles.headerText}>Sign in Your Account</Text>
        <Text style={styles.subText}>Welcome back! Please enter your details</Text>

        <View style={styles.divider}>
          <View style={styles.line} />
          <Text style={styles.dividerText}>SIGN IN WITH EMAIL</Text>
          <View style={styles.line} />
        </View>

        <View style={styles.form}>
          <View style={getInputWrapperStyle('email')}>
            <TextInput
              placeholder="Email Address"
              placeholderTextColor="#c64969"
              style={getInputStyle('email')}
              keyboardType="email-address"
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField('')}
            />
            <Image source={require('../assets/images/Email.png')} style={styles.iconRight} />
          </View>

          <View style={getInputWrapperStyle('password')}>
            <TextInput
              placeholder="Password"
              placeholderTextColor="#c64969"
              style={getInputStyle('password')}
              value={getDisplayValue(password, passwordVisible)}
              onChangeText={(text) => {
                if (!passwordVisible) {
                  const currentLength = password.length;
                  if (text.length > currentLength) {
                    const newChars = text.slice(currentLength);
                    setPassword(password + newChars.replace(/•/g, ''));
                  } else if (text.length < currentLength) {
                    setPassword(password.slice(0, text.length));
                  }
                } else {
                  setPassword(text);
                }
              }}
              textContentType="none"
              autoComplete="off"
              autoCorrect={false}
              secureTextEntry={false}
              onFocus={() => setFocusedField('password')}
              onBlur={() => setFocusedField('')}
            />
            <TouchableOpacity 
              onPress={() => setPasswordVisible(!passwordVisible)} 
              style={styles.iconTouchable}
              activeOpacity={0.7}
            >
              <Image
                source={
                  passwordVisible
                    ? require('../assets/images/open.png')
                    : require('../assets/images/close.png')
                }
                style={styles.iconRight}
              />
            </TouchableOpacity>
          </View>

          {/* CHANGED: Navigate to ProductDetailsScreen on login */}
          <TouchableOpacity 
            style={styles.loginButton} 
            onPress={() => navigation.navigate('ProductDetailsScreen')}
          >
            <Text style={styles.loginButtonText}>Log In</Text>
          </TouchableOpacity>

          <View style={styles.signUpRow}>
            <Text style={styles.signUpText}>Don't have an account yet? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('NextScreen')}>
              <Text style={styles.signUpLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    width: width,
    height: height,
  },
  wrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  logoText: {
    width: 200,
    height: 60,
    resizeMode: 'contain',
    marginTop: 76,
  },
  exploreImage: {
    width: 310,
    height: 100,
    resizeMode: 'contain',
    marginVertical: 15,
    marginTop: -10,
    marginBottom: 30,
  },
  headerText: {
    fontSize: 30,
    color: '#c64969',
    fontFamily: 'DMSans_700Bold',
    marginBottom: 15,
    marginTop: -30,
  },
  subText: {
    fontSize: 14,
    color: '#6e1e3c',
    fontFamily: 'DMSans_400Regular',
    marginBottom: 30,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
    width: '90%',
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#c64969',
  },
  dividerText: {
    marginHorizontal: 10,
    color: '#c64969',
    fontFamily: 'DMSans_700Bold',
    fontSize: 14,
  },
  form: {
    width: '100%',
    alignItems: 'center',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5c7d4',
    borderRadius: 8,
    marginVertical: 8,
    paddingHorizontal: 12,
    paddingRight: 12,
    width: '90%',
    borderWidth: 2,
    borderColor: '#f5c7d4',
  },
  inputWrapperFocused: {
    borderColor: '#c64969',
  },
  iconRight: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    marginLeft: 9,
  },
  iconTouchable: {
    padding: 4,
  },
  inputField: {
    flex: 1,
    color: '#c64969',
    fontFamily: 'Garamond',
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 0,
    borderWidth: 0,
    outlineStyle: 'none',
  },
  inputFieldFocused: {
    borderWidth: 0,
    outlineStyle: 'none',
  },
  loginButton: {
    backgroundColor: '#6e1e3c',
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 8,
    marginTop: 20,
    width: '90%',
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'Garamond',
    fontWeight: 'bold',
  },
  signUpRow: {
    flexDirection: 'row',
    marginTop: 15,
  },
  signUpText: {
    color: '#c64969',
    fontFamily: 'Garamond',
    fontSize: 16,
  },
  signUpLink: {
    color: '#c64969',
    fontFamily: 'Garamond',
    fontWeight: 'bold',
    textDecorationLine: 'underline',
    fontSize: 16,
  },
});