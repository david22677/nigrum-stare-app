import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

export function AnimatedSplashOverlay() {
  return null;
}

export function AnimatedIcon() {
  return (
    <View style={styles.iconContainer}>
      <Image source={require('../../assets/brand/nigrum-logo.png')} style={styles.logo} contentFit="contain"/>
    </View>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    width: 128,
    height: 128,
    backgroundColor: '#10291F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 104,
    height: 42,
  },
});
