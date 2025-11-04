import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Button,
  TouchableOpacity,
  Alert,
} from 'react-native';

const operations = [
  { key: 'add', text: 'Cộng' },
  { key: 'subtract', text: 'Trừ' },
  { key: 'multiply', text: 'Nhân' },
  { key: 'divide', text: 'Chia' },
  { key: 'compare', text: 'So sánh' },
];

const Calculator = () => {
  const [number1, setNumber1] = useState('');
  const [number2, setNumber2] = useState('');
  const [selectedOp, setSelectedOp] = useState('compare');
  const [result, setResult] = useState('');

  const handleCalculate = () => {
    const num1 = parseFloat(number1);
    const num2 = parseFloat(number2);

    if (isNaN(num1) || isNaN(num2)) {
      Alert.alert('Lỗi', 'Vui lòng nhập số hợp lệ!');
      return;
    }

    let calculationResult = '';

    switch (selectedOp) {
      case 'add':
        calculationResult = `Kết quả: ${num1 + num2}`;
        break;
      case 'subtract':
        calculationResult = `Kết quả: ${num1 - num2}`;
        break;
      case 'multiply':
        calculationResult = `Kết quả: ${num1 * num2}`;
        break;
      case 'divide':
        if (num2 === 0) {
          Alert.alert('Lỗi', 'Không thể chia cho 0!');
          return;
        }
        calculationResult = `Kết quả: ${(num1 / num2).toFixed(2)}`;
        break;
      case 'compare':
        if (num1 > num2) {
          calculationResult = `Số lớn hơn là: ${num1}`;
        } else if (num2 > num1) {
          calculationResult = `Số lớn hơn là: ${num2}`;
        } else {
          calculationResult = 'Hai số bằng nhau';
        }
        break;
      default:
        break;
    }

    setResult(calculationResult);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>
        <Text style={styles.title}>Máy tính với Radio Buttons</Text>

        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={number1}
          onChangeText={setNumber1}
          placeholder="Nhập số thứ nhất"
        />
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={number2}
          onChangeText={setNumber2}
          placeholder="Nhập số thứ hai"
        />

        <Text style={styles.label}>Chọn phép toán:</Text>
        <View style={styles.radioGroup}>
          {operations.map(op => (
            <TouchableOpacity
              key={op.key}
              style={styles.radioContainer}
              onPress={() => setSelectedOp(op.key)}
            >
              <View style={styles.radioButton}>
                {selectedOp === op.key && (
                  <View style={styles.radioButtonIcon} />
                )}
              </View>
              <Text style={styles.radioText}>{op.text}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Button title="Tính" onPress={handleCalculate} />

        {result ? <Text style={styles.result}>{result}</Text> : null}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerContainer: {
    width: '90%',
    padding: 20,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 15,
    fontSize: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 10,
  },
  radioGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  radioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '48%',
    marginBottom: 10,
  },
  radioButton: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  radioButtonIcon: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: '#007AFF',
  },
  radioText: {
    fontSize: 16,
  },
  result: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
  },
});

export default Calculator;
