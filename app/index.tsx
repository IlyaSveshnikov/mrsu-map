import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Image
          source={require('../assets/images/map_logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.text}>Добро пожаловать в навигатор по МГУ им. Н. П. Огарева</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => router.replace('/map')} activeOpacity={0.8}>
        <Text style={styles.buttonText}>Продолжить</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fb',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 80,
    paddingHorizontal: 32,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },
  logo: {
    width: 180,
    height: 180,
    borderRadius: 16,
  },
  text: {
    fontSize: 24,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
    lineHeight: 34,
  },
  button: {
    width: '100%',
    paddingVertical: 16,
    backgroundColor: '#111827',
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
  },
});
