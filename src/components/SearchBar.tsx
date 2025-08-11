import React from 'react';
import { View, TextInput, StyleSheet, Image } from 'react-native';

interface SearchBarProps {
  value: string;
  onChange: (text: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => (
  <View style={styles.container}>
    <View style={styles.innerRow}>
      {/* Left icon/image */}
      <Image
        source={require('../assets/leftarrow.png')} // Use your left icon image name
        style={styles.icon}
        resizeMode="contain"
      />
      <TextInput
        placeholder="Search dish for your Party..."
        value={value}
        onChangeText={onChange}
        style={styles.input}
        autoCapitalize="none"
        clearButtonMode="always"
        placeholderTextColor="#94a3b8"
      />
      {/* Search glass image */}
      <Image
        source={require('../assets/search.png')} 
        style={styles.icon}
        resizeMode="contain"
      />
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: { marginVertical: 12, marginHorizontal: 12 },
  innerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: "#f3f4f6",
    borderRadius: 13,
    borderWidth: 1.2,
    borderColor: "#e5e7eb",
  },
  icon: {
    width: 22,
    height: 22,
    marginHorizontal: 6,
  },
  input: {
    flex: 1,
    paddingVertical: 11,
    paddingHorizontal: 6,
    fontSize: 16,
    color: "#22223b",
    backgroundColor: "transparent",
  },
});

export default SearchBar;
