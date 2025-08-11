import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface SelectionSummaryProps {
  totalSelected: number;
  onContinue: () => void;
}

const SelectionSummary: React.FC<SelectionSummaryProps> = ({ totalSelected, onContinue }) => (
  <View style={styles.container}>
    <Text style={styles.countText}>Total Selected: {totalSelected}</Text>
    <TouchableOpacity style={styles.cta} onPress={onContinue}>
      <Text style={styles.ctaText}>Continue</Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1.5,
    borderColor: '#e5e7eb',
    elevation: 12,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    minHeight: 64
  },
  countText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: "#22223b",
  },
  cta: {
    backgroundColor: '#1C1C1C',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 34
  },
  ctaText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
  }
});

export default SelectionSummary;
