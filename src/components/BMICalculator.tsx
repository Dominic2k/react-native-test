import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Keyboard,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const BMICalculator = () => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');

  const [bmi, setBmi] = useState<string | null>(null);

  const [status, setStatus] = useState('');
  const [statusColor, setStatusColor] = useState('#333');
  const [idealWeight, setIdealWeight] = useState('');

  const insets = useSafeAreaInsets();

  // 🧩 Thêm ref cho 2 ô nhập
  const heightInputRef = useRef<TextInput | null>(null);
  const weightInputRef = useRef<TextInput | null>(null);

  const handleCalculate = () => {
    Keyboard.dismiss();
    const h = parseFloat(height);
    const w = parseFloat(weight);

    // ⚠️ Kiểm tra lỗi nhập cho chiều cao
    if (isNaN(h) || h <= 0) {
      Alert.alert('Lỗi', 'Vui lòng nhập chiều cao (cm) hợp lệ.', [
        {
          text: 'OK',
          onPress: () => {
            // Sau khi nhấn OK, focus lại vào ô chiều cao
            setTimeout(() => heightInputRef.current?.focus(), 100);
          },
        },
      ]);
      return;
    }

    // ⚠️ Kiểm tra lỗi nhập cho cân nặng
    if (isNaN(w) || w <= 0) {
      Alert.alert('Lỗi', 'Vui lòng nhập cân nặng (kg) hợp lệ.', [
        {
          text: 'OK',
          onPress: () => {
            // Sau khi nhấn OK, focus lại vào ô cân nặng
            setTimeout(() => weightInputRef.current?.focus(), 100);
          },
        },
      ]);
      return;
    }

    const hInMeters = h / 100;
    const bmiValue = w / (hInMeters * hInMeters);
    setBmi(bmiValue.toFixed(2));

    if (bmiValue < 18.5) {
      setStatus('Thiếu cân (Underweight)');
      setStatusColor('#3498db');
    } else if (bmiValue < 25) {
      setStatus('Bình thường (Normal)');
      setStatusColor('#2ecc71');
    } else if (bmiValue < 30) {
      setStatus('Thừa cân (Overweight)');
      setStatusColor('#f39c12');
    } else {
      setStatus('Béo phì (Obese)');
      setStatusColor('#e74c3c');
    }

    const minWeight = 18.5 * (hInMeters * hInMeters);
    const maxWeight = 24.9 * (hInMeters * hInMeters);
    setIdealWeight(
      `Khoảng cân nặng lý tưởng của bạn là: ${minWeight.toFixed(
        1,
      )}kg - ${maxWeight.toFixed(1)}kg`,
    );
  };

  const handleReset = () => {
    Keyboard.dismiss();
    setHeight('');
    setWeight('');
    setBmi(null);
    setStatus('');
    setIdealWeight('');
    setStatusColor('#333');

    // Reset xong focus lại ô chiều cao đầu tiên
    setTimeout(() => heightInputRef.current?.focus(), 100);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.flexOne}
    >
      <ScrollView
        style={[
          styles.flexOne,
          { paddingTop: insets.top, paddingBottom: insets.bottom },
        ]}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Máy tính BMI</Text>
        <Text style={styles.subtitle}>Kiểm tra chỉ số cơ thể của bạn</Text>

        {/* 🧩 Gán ref vào ô nhập */}
        <TextInput
          ref={heightInputRef}
          style={styles.input}
          placeholder="Chiều cao (cm)"
          keyboardType="numeric"
          value={height}
          onChangeText={setHeight}
          returnKeyType="next"
          onSubmitEditing={() => weightInputRef.current?.focus()} // Enter → nhảy sang ô cân nặng
        />

        <TextInput
          ref={weightInputRef}
          style={styles.input}
          placeholder="Cân nặng (kg)"
          keyboardType="numeric"
          value={weight}
          onChangeText={setWeight}
          returnKeyType="done"
        />

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
            <Text style={styles.buttonText}>Reset</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.calcButton} onPress={handleCalculate}>
            <Text style={styles.buttonText}>Tính toán</Text>
          </TouchableOpacity>
        </View>

        {bmi && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultBmiLabel}>Chỉ số BMI của bạn</Text>
            <Text style={[styles.resultBmiValue, { color: statusColor }]}>
              {bmi}
            </Text>
            <Text style={[styles.resultStatus, { color: statusColor }]}>
              {status}
            </Text>
            <View style={styles.suggestionBox}>
              <Text style={styles.suggestionText}>{idealWeight}</Text>
              <Text style={styles.adviceText}>
                Lưu ý: Chỉ số BMI chỉ mang tính tham khảo. Hãy tham khảo ý kiến
                bác sĩ để có đánh giá sức khỏe chính xác nhất.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flexOne: { flex: 1 },
  container: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 30,
    backgroundColor: '#f7f9fc',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  input: {
    backgroundColor: '#fff',
    height: 55,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 20,
    paddingHorizontal: 15,
    fontSize: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  calcButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginLeft: 5,
  },
  resetButton: {
    flex: 1,
    backgroundColor: '#6c757d',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginRight: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultContainer: {
    marginTop: 30,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultBmiLabel: { fontSize: 16, color: '#555' },
  resultBmiValue: { fontSize: 64, fontWeight: 'bold', marginVertical: 10 },
  resultStatus: { fontSize: 20, fontWeight: 'bold', fontStyle: 'italic' },
  suggestionBox: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#f7f9fc',
    borderRadius: 8,
    width: '100%',
  },
  suggestionText: {
    fontSize: 15,
    color: '#333',
    textAlign: 'center',
    fontWeight: '500',
  },
  adviceText: {
    fontSize: 13,
    color: '#777',
    textAlign: 'center',
    marginTop: 10,
    fontStyle: 'italic',
  },
});

export default BMICalculator;
