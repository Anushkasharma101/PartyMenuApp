import React, { useEffect, useRef } from 'react';
import { View, TouchableOpacity, Animated, StyleSheet } from 'react-native';

interface Filters {
  VEG: boolean;
  'NON VEG': boolean;
}

interface VegNonVegFilterProps {
  filters: Filters;
  onChange: (type: keyof Filters) => void;
}

interface ToggleProps {
  color: string;
  active: boolean;
  onToggle: () => void;
}

const VegNonVegToggle: React.FC<ToggleProps> = ({ color, active, onToggle }) => {
  const anim = useRef(new Animated.Value(active ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: active ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [active,anim]);

  const translateX = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 34],
  });

  const trackColor = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#e5e7eb', color],
  });

  return (
    <TouchableOpacity onPress={onToggle} activeOpacity={0.8}>
      <Animated.View style={[styles.track, { backgroundColor: trackColor }]}>
        <Animated.View
          style={[
            styles.handle,
            { borderColor: color, transform: [{ translateX }] },
          ]}
        >
          <View style={[styles.innerCircle, { backgroundColor: color }]} />
        </Animated.View>
      </Animated.View>
    </TouchableOpacity>
  );
};

const VegNonVegFilter: React.FC<VegNonVegFilterProps> = ({ filters, onChange }) => {
  return (
    <View style={styles.row}>
      <VegNonVegToggle
        color="#16a34a"
        active={filters.VEG}
        onToggle={() => onChange('VEG')}
      />
      <VegNonVegToggle
        color="#dc2626"
        active={filters['NON VEG']}
        onToggle={() => onChange('NON VEG')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 15,
    justifyContent: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  track: {
    width: 60,
    height: 26,
    borderRadius: 50,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  handle: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 2,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerCircle: {
    width: 10,
    height: 10,
    borderRadius: 6,
  },
});

export default VegNonVegFilter;
