import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

type FilterType = 'VEG' | 'NON VEG';

interface VegNonVegFilterProps {
  filters: Record<FilterType, boolean>;
  onChange: (type: FilterType) => void;
}

const VegNonVegFilter: React.FC<VegNonVegFilterProps> = ({ filters, onChange }) => (
  <View style={styles.row}>
    {(['VEG', 'NON VEG'] as FilterType[]).map((type, idx) => (
      <TouchableOpacity
        key={type}
        style={[
          styles.btn,
          filters[type] && styles.btnActive,
          idx === 0 && { marginRight: 12 }
        ]}
        onPress={() => onChange(type)}
      >
        <View style={[styles.dot, { backgroundColor: type === "VEG" ? "#10b981" : "#dc2626" }]} />
        <Text style={[
          styles.btnText,
          filters[type] && styles.btnTextActive,
        ]}>
          {type}
        </Text>
      </TouchableOpacity>
    ))}
  </View>
);

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center', marginVertical: 10 },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: "#3b82f6",
    backgroundColor: "#fff"
  },
  btnActive: { backgroundColor: '#3b82f6', borderColor: "#3b82f6" },
  btnText: { color: '#3b82f6', fontWeight: 'bold', marginLeft: 7, fontSize: 15 },
  btnTextActive: { color: "#fff" },
  dot: { width: 12, height: 12, borderRadius: 6, marginRight: 3, borderWidth: 2, borderColor: "#fff" }
});

export default VegNonVegFilter;
