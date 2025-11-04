import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

const { width, height } = Dimensions.get('window');

// Chia màn hình thành 3 cột × 3 hàng
const BOX_WIDTH = width / 3;
const BOX_HEIGHT = height / 3;

const colors: string[] = [
  '#FF5733',
  '#33FF57',
  '#3357FF',
  '#F4A261',
  '#2A9D8F',
  '#E9C46A',
  '#E76F51',
  '#264653',
  '#E63946',
];

const GridLayout: React.FC = () => {
  return (
    <View style={styles.container}>
      {colors.map((color, index) => (
        <TouchableOpacity
          key={index}
          style={[styles.box, { backgroundColor: color }]}
          activeOpacity={0.8}
        >
          <Text style={[styles.text, { color: getContrastColor(color) }]}>
            Box {index + 1}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const getContrastColor = (hex: string): string => {
  if (typeof hex !== 'string') return '#000';
  let clean = hex.trim().replace('#', '').toLowerCase();
  if (clean.length === 3)
    clean = clean
      .split('')
      .map(ch => ch + ch)
      .join('');
  if (!/^[0-9a-f]{6}$/.test(clean)) return '#000';
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 155 ? '#000' : '#fff';
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: width,
    height: height,
  },
  box: {
    width: BOX_WIDTH,
    height: BOX_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default GridLayout;
