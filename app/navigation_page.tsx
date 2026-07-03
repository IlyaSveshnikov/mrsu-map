import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { findRoomFloor } from '../data/rooms';

export default function NavigationScreen() {
  const router = useRouter();
  const [room, setRoom] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSearch = () => {
    const query = room.trim();
    if (!query) {
      setError('Введите номер аудитории');
      return;
    }

    const floor = findRoomFloor(query);
    if (floor === null) {
      setError(`Аудитория «${query}» не найдена`);
      return;
    }

    setError(null);
    router.navigate({
      pathname: '/map',
      params: { room: query, floor: String(floor), q: String(Date.now()) },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Поиск аудитории</Text>
      <Text style={styles.subtitle}>
        Введите номер аудитории, чтобы найти её на плане корпуса
      </Text>

      <View style={[styles.inputWrapper, error ? styles.inputWrapperError : null]}>
        <MaterialIcons name="search" size={22} color="#9ca3af" />
        <TextInput
          style={styles.input}
          value={room}
          onChangeText={(text) => {
            setRoom(text);
            if (error) setError(null);
          }}
          placeholder="Например, 201"
          placeholderTextColor="#9ca3af"
          autoFocus
          returnKeyType="search"
          onSubmitEditing={handleSearch}
        />
      </View>

      {error ? (
        <View style={styles.errorBox}>
          <MaterialIcons name="error-outline" size={18} color="#b91c1c" />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}

      <TouchableOpacity style={styles.button} onPress={handleSearch} activeOpacity={0.8}>
        <MaterialIcons name="navigation" size={20} color="white" />
        <Text style={styles.buttonText}>Найти</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fb',
    padding: 24,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    lineHeight: 22,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    paddingHorizontal: 14,
    marginTop: 4,
  },
  inputWrapperError: {
    borderColor: '#b91c1c',
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 18,
    color: '#111827',
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  errorText: {
    color: '#b91c1c',
    fontSize: 15,
  },
  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    width: '100%',
    paddingVertical: 16,
    backgroundColor: '#111827',
    borderRadius: 14,
    marginTop: 4,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
  },
});
