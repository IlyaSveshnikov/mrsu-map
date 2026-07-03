import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

interface BottomBarProps {
  onLegends: () => void;
  onNavigation: () => void;
}

const SearchBar: React.FC<BottomBarProps> = ({ onLegends, onNavigation }) => {
  return (
    <>
      <TouchableOpacity style={styles.button} onPress={onLegends} activeOpacity={0.6}>
        <MaterialIcons name="info-outline" size={24} color="#111827" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={onNavigation} activeOpacity={0.6}>
        <MaterialIcons name="navigation" size={24} color="#111827" />
      </TouchableOpacity>
    </>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
});

export default SearchBar;
