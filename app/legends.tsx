import { Image } from 'expo-image';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const LEGENDS = [
  { image: require('../assets/signs/wc.svg'), label: 'WC' },
  { image: require('../assets/signs/food.svg'), label: 'Буфет' },
  { image: require('../assets/signs/ladder.svg'), label: 'Лестница' },
  { image: require('../assets/signs/elevator.svg'), label: 'Лифт' },
  { image: require('../assets/signs/launge.svg'), label: 'Зона отдыха' },
  { image: require('../assets/signs/wardrobe.svg'), label: 'Гардероб' },
];

export default function LegendsScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Условные обозначения</Text>
      {LEGENDS.map(({ image, label }) => (
        <View key={label} style={styles.row}>
          <View style={styles.iconBox}>
            <Image source={image} style={styles.icon} contentFit="contain" />
          </View>
          <Text style={styles.label}>{label}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fb',
  },
  content: {
    padding: 20,
    paddingTop: 24,
    gap: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 30,
    height: 30,
  },
  label: {
    fontSize: 16,
    color: '#374151',
  },
});
