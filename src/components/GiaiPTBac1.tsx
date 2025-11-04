import { StyleSheet, Text, View, Alert, TextInput, Button } from 'react-native';
import React, { useState } from 'react';

const GiaiPTBac1 = () => {
  const [a, setA] = useState('');
  const [b, setB] = useState('');

  const solveEquation = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (isNaN(numA) || isNaN(numB)) {
      Alert.alert('Lỗi', 'Vui lòng nhập số hợp lệ cho a và b.');
      return;
    }

    if (numA === 0) {
      if (numB === 0) {
        Alert.alert('Kết quả', 'Phương trình có vô số nghiệm.');
      } else {
        Alert;
      }
    } else {
      const x = -numB / numA;
      Alert.alert('Kết quả', `Nghiệm của phương trình là: x = ${x}`);
    }
  };

  return (
    <View>
      <Text style={styles.text}>GiaiPTBac1</Text>

      <TextInput
        keyboardType="numeric"
        value={a}
        onChangeText={setA}
        placeholder="Nhap a"
      />
      <TextInput
        keyboardType="numeric"
        value={b}
        onChangeText={setB}
        placeholder="Nhap b"
      />

      <Button title="Giải phương trình" onPress={solveEquation} />
    </View>
  );
};

export default GiaiPTBac1;

const styles = StyleSheet.create({
  text: {
    color: 'red',
  },
});
