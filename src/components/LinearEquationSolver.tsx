import React, { useState, useRef } from 'react';
// 1. Import thêm TouchableOpacity để tạo nút bấm tùy chỉnh
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';

const LinearEquationSolver = () => {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [result, setResult] = useState('');

  // Gõ TypeScript cho ref để code an toàn hơn
  const aInputRef = useRef<TextInput | null>(null);
  const bInputRef = useRef<TextInput | null>(null);

  const solveEquation = () => {
    // Ẩn bàn phím khi nhấn nút
    Keyboard.dismiss();

    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (isNaN(numA)) {
      setResult('Lỗi: Vui lòng nhập số hợp lệ cho a.');
      aInputRef.current?.focus();
      return;
    }

    if (isNaN(numB)) {
      setResult('Lỗi: Vui lòng nhập số hợp lệ cho b.');
      bInputRef.current?.focus();
      return;
    }

    if (numA === 0) {
      if (numB === 0) {
        setResult('Kết quả: Phương trình có vô số nghiệm.');
      } else {
        setResult('Kết quả: Phương trình vô nghiệm.');
      }
    } else {
      const x = -numB / numA;
      // Làm tròn kết quả để hiển thị đẹp hơn
      setResult(
        `Kết quả: Nghiệm của phương trình là x = ${Number(x.toFixed(2))}`,
      );
    }
  };

  return (
    // Sử dụng TouchableWithoutFeedback để ẩn bàn phím khi người dùng chạm ra ngoài
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      {/* 2. Gộp tất cả vào một View container duy nhất */}
      <View style={styles.container}>
        <Text style={styles.title}>Giải phương trình bậc nhất</Text>
        <Text style={styles.equationText}>$ax + b = 0$</Text>

        <TextInput
          ref={aInputRef}
          style={styles.input}
          placeholder="Nhập hệ số a"
          keyboardType="numeric"
          value={a}
          onChangeText={setA}
        />

        <TextInput
          ref={bInputRef}
          style={styles.input}
          placeholder="Nhập hệ số b"
          keyboardType="numeric"
          value={b}
          onChangeText={setB}
        />

        {/* 3. Thay thế Button bằng TouchableOpacity */}
        <TouchableOpacity style={styles.button} onPress={solveEquation}>
          <Text style={styles.buttonText}>Tìm nghiệm X</Text>
        </TouchableOpacity>

        {/* 4. Hiển thị kết quả với style có điều kiện */}
        {result ? (
          <Text
            style={[
              styles.resultText,
              // Nếu kết quả có chữ "Lỗi" thì dùng style lỗi, ngược lại dùng style thành công
              result.includes('Lỗi') ? styles.errorText : styles.successText,
            ]}
          >
            {result}
          </Text>
        ) : null}
      </View>
    </TouchableWithoutFeedback>
  );
};

// 5. Toàn bộ phần StyleSheet được làm mới
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#F7F9FC', // Màu nền nhẹ nhàng
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  equationText: {
    fontSize: 20,
    color: '#555',
    marginBottom: 30,
    fontStyle: 'italic',
  },
  input: {
    width: '90%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 15,
    fontSize: 16,
    // Thêm bóng đổ cho input
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  button: {
    width: '90%',
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    // Thêm bóng đổ cho button
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  resultText: {
    marginTop: 30,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingHorizontal: 10,
  },
  // Style riêng cho thông báo lỗi
  errorText: {
    color: '#D32F2F', // Màu đỏ đậm
  },
  // Style riêng cho kết quả thành công
  successText: {
    color: '#2E7D32', // Màu xanh lá đậm
  },
});

export default LinearEquationSolver;
