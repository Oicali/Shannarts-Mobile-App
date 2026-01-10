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

export default function NextScreen({ navigation }) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [focusedField, setFocusedField] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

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

  const getInputWrapperHalfStyle = (fieldName) => [
    styles.inputWrapperHalf,
    focusedField === fieldName && styles.inputWrapperHalfFocused,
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

        <Text style={styles.headerText}>Create your account in just a few steps</Text>

        <View style={styles.divider}>
          <View style={styles.line} />
          <Text style={styles.dividerText}>SIGN UP WITH EMAIL</Text>
          <View style={styles.line} />
        </View>

        <View style={styles.form}>
          <View style={styles.row}>
            <View style={getInputWrapperHalfStyle('first')}>
              <TextInput
                placeholder="First Name"
                placeholderTextColor="#c64969"
                style={getInputStyle('first')}
                onFocus={() => setFocusedField('first')}
                onBlur={() => setFocusedField('')}
              />
              <Image source={require('../assets/images/user.png')} style={styles.iconUser} />
            </View>
            <View style={getInputWrapperHalfStyle('last')}>
              <TextInput
                placeholder="Last Name"
                placeholderTextColor="#c64969"
                style={getInputStyle('last')}
                onFocus={() => setFocusedField('last')}
                onBlur={() => setFocusedField('')}
              />
              <Image source={require('../assets/images/user.png')} style={styles.iconUser} />
            </View>
          </View>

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

          <View style={getInputWrapperStyle('phone')}>
            <TextInput
              placeholder="Phone Number"
              placeholderTextColor="#c64969"
              style={getInputStyle('phone')}
              keyboardType="phone-pad"
              onFocus={() => setFocusedField('phone')}
              onBlur={() => setFocusedField('')}
            />
            <Image source={require('../assets/images/phone.png')} style={styles.iconRight} />
          </View>

          <View style={getInputWrapperStyle('password')}>
            <TextInput
              placeholder="Password"
              placeholderTextColor="#c64969"
              style={getInputStyle('password')}
              value={getDisplayValue(password, passwordVisible)}
              onChangeText={(text) => {
                // If password is hidden, we need to handle the masked input
                if (!passwordVisible) {
                  // Count the number of bullets in current display
                  const currentLength = password.length;
                  const newLength = text.replace(/•/g, '').length + (text.length - text.replace(/•/g, '').length);
                  
                  if (text.length > currentLength) {
                    // Adding characters - get the new character(s)
                    const newChars = text.slice(currentLength);
                    setPassword(password + newChars.replace(/•/g, ''));
                  } else if (text.length < currentLength) {
                    // Removing characters
                    setPassword(password.slice(0, text.length));
                  }
                } else {
                  // If visible, just set the text normally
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
            <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)} style={styles.iconTouchable}>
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

          <View style={getInputWrapperStyle('confirm')}>
            <TextInput
              placeholder="Confirm Password"
              placeholderTextColor="#c64969"
              style={getInputStyle('confirm')}
              value={getDisplayValue(confirmPassword, confirmVisible)}
              onChangeText={(text) => {
                // If password is hidden, we need to handle the masked input
                if (!confirmVisible) {
                  // Count the number of bullets in current display
                  const currentLength = confirmPassword.length;
                  const newLength = text.replace(/•/g, '').length + (text.length - text.replace(/•/g, '').length);
                  
                  if (text.length > currentLength) {
                    // Adding characters - get the new character(s)
                    const newChars = text.slice(currentLength);
                    setConfirmPassword(confirmPassword + newChars.replace(/•/g, ''));
                  } else if (text.length < currentLength) {
                    // Removing characters
                    setConfirmPassword(confirmPassword.slice(0, text.length));
                  }
                } else {
                  // If visible, just set the text normally
                  setConfirmPassword(text);
                }
              }}
              textContentType="none"
              autoComplete="off"
              autoCorrect={false}
              secureTextEntry={false}
              onFocus={() => setFocusedField('confirm')}
              onBlur={() => setFocusedField('')}
            />
            <TouchableOpacity onPress={() => setConfirmVisible(!confirmVisible)} style={styles.iconTouchable}>
              <Image
                source={
                  confirmVisible
                    ? require('../assets/images/open.png')
                    : require('../assets/images/close.png')
                }
                style={styles.iconRight}
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.createButton} onPress={() => navigation.goBack()}>
            <Text style={styles.createButtonText}>Create Account</Text>
          </TouchableOpacity>

          <View style={styles.signInRow}>
            <Text style={styles.signInText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Home')}>
              <Text style={styles.signInLink}>Sign In</Text>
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
    marginTop: 100,
  },
  exploreImage: {
    width: 310,
    height: 100,
    resizeMode: 'contain',
    marginVertical: 15,
    marginTop: -20,
  },
  headerText: {
    fontSize: 15,
    color: '#c64969',
    fontFamily: 'DMSans_400Regular',
    marginBottom: 15,
    marginTop: -30,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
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
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
  },
  inputWrapperHalf: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5c7d4',
    borderRadius: 8,
    marginVertical: 6,
    paddingHorizontal: 12,
    paddingRight: 12,
    width: '48%',
    borderWidth: 2,
    borderColor: '#f5c7d4',
  },
  inputWrapperHalfFocused: {
    borderColor: '#c64969',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5c7d4',
    borderRadius: 8,
    marginVertical: 6,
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
    marginLeft: 8,
  },
  iconUser: {
    width: 18,
    height: 18,
    resizeMode: 'contain',
    marginLeft: -38,
  },
  iconTouchable: {
    padding: 4,
  },
  inputField: {
    flex: 1,
    color: '#c64969',
    fontFamily: 'Garamond',
    fontSize: 15,
    paddingVertical: 12,
    paddingHorizontal: 0,
    borderWidth: 0,
    outlineStyle: 'none',
  },
  inputFieldFocused: {
    borderWidth: 0,
    outlineStyle: 'none',
  },
  createButton: {
    backgroundColor: '#6e1e3c',
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 8,
    marginTop: 10,
    width: '90%',
    alignItems: 'center',
  },
  createButtonText: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'Garamond',
    fontWeight: 'bold',
  },
  signInRow: {
    flexDirection: 'row',
    marginTop: 15,
  },
  signInText: {
    color: '#C64969',
    fontFamily: 'Garamond',
    fontSize: 16,
  },
  signInLink: {
    color: '#C64969',
    fontFamily: 'Garamond',
    textDecorationLine: 'underline',
    fontSize: 16,
    fontWeight: 'bold',
  },
});