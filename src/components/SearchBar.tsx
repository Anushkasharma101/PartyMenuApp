import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

interface SearchBarProps {
  value: string;
  onChange: (text: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => (
  <View style={styles.container}>
    <TextInput
      placeholder="Search dishes..."
      value={value}
      onChangeText={onChange}
      style={styles.input}
      autoCapitalize="none"
      clearButtonMode="always"
      placeholderTextColor="#94a3b8"
    />
  </View>
);

const styles = StyleSheet.create({
  container: { marginVertical: 12, marginHorizontal: 12 },
  input: {
    padding: 11,
    backgroundColor: "#f3f4f6",
    borderRadius: 13,
    fontSize: 16,
    color: "#22223b",
    borderWidth: 1.2,
    borderColor: "#e5e7eb",
  }
});

export default SearchBar;
