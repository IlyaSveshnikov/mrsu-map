import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface FloorsSwitcherProps {
  onFloorChange: (floor: number) => void;
  currentFloor?: number;
  minFloor?: number;
  maxFloor?: number;
}

const FloorsSwitcher: React.FC<FloorsSwitcherProps> = ({
  onFloorChange,
  currentFloor = 1,
  minFloor = 1,
  maxFloor = 10
}) => {
  const goUp = () => {
    if (currentFloor < maxFloor) {
      onFloorChange(currentFloor + 1);
    }
  };

  const goDown = () => {
    if (currentFloor > minFloor) {
      onFloorChange(currentFloor - 1);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.arrowButton, currentFloor <= minFloor && styles.arrowButtonDisabled]}
        onPress={goDown}
        disabled={currentFloor <= minFloor}
      >
        <MaterialIcons name="keyboard-arrow-down" size={24} color="#374151" />
      </TouchableOpacity>

      <View style={styles.floorBox}>
        <Text style={styles.floorText}>{currentFloor}</Text>
      </View>

      <TouchableOpacity
        style={[styles.arrowButton, currentFloor >= maxFloor && styles.arrowButtonDisabled]}
        onPress={goUp}
        disabled={currentFloor >= maxFloor}
      >
        <MaterialIcons name="keyboard-arrow-up" size={24} color="#374151" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  arrowButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#d1d5db',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowButtonDisabled: {
    opacity: 0.35,
  },
  floorBox: {
    minWidth: 40,
    height: 40,
    paddingHorizontal: 10,
    backgroundColor: '#111827',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floorText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default FloorsSwitcher;
