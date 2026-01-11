import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';

export default function SplashScreen({ navigation }) {
  // Logo icon
  const logoScale = useRef(new Animated.Value(0.3)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoTranslateY = useRef(new Animated.Value(0)).current;

  // Logo name (same start position, hidden)
  const nameOpacity = useRef(new Animated.Value(0)).current;
  const nameTranslateY = useRef(new Animated.Value(0)).current;

  // Background
  const bgOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      // 1️⃣ Logo only appears
      Animated.parallel([
        Animated.timing(logoScale, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ]),

      // 2️⃣ Split animation + background fade
      Animated.parallel([
        // Logo moves UP
        Animated.timing(logoTranslateY, {
          toValue: -30,
          duration: 700,
          useNativeDriver: true,
        }),

        // Logo name moves DOWN into place
        Animated.timing(nameTranslateY, {
          toValue: 30,
          duration: 700,
          useNativeDriver: true,
        }),

        // Logo name fades in
        Animated.timing(nameOpacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),

        // Background fades in
        Animated.timing(bgOpacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace('Home');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* Background */}
      <Animated.Image
        source={require('../assets/Logobg.png')}
        style={[styles.background, { opacity: bgOpacity }]}
        resizeMode="cover"
      />

      {/* Logo Icon */}
      <Animated.Image
        source={require('../assets/Logoup.png')}
        style={[
          styles.logo,
          {
            opacity: logoOpacity,
            transform: [
              { scale: logoScale },
              { translateY: logoTranslateY },
            ],
          },
        ]}
        resizeMode="contain"
      />

      {/* Logo Name (same start position) */}
      <Animated.Image
        source={require('../assets/Logodown.png')}
        style={[
          styles.logoName,
          {
            opacity: nameOpacity,
            transform: [{ translateY: nameTranslateY }],
          },
        ]}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  logo: {
    width: 180,
    height: 180,
    position: 'absolute',
    zIndex: 2,
  },
  logoName: {
    width: 220,
    height: 60,
    position: 'absolute',
    zIndex: 2,
  },
});
