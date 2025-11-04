import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Button, Alert } from 'react-native';

const AlertNameUsingState = () => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');

  const handleShowInfo = () => {
    if (name && age) {
      Alert.alert("Thông tin của bạn", `Tên: ${name}\nTuổi: ${age}`);
    } else {
      Alert.alert("Thông báo", "Chưa có thông tin");
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Nhập tên"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Nhập tuổi"
        value={age}
        onChangeText={setAge}
        keyboardType="numeric"
      />

      <Button title="Display information" onPress={handleShowInfo} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginVertical: 5,
    borderRadius: 5,
  },
});

export default AlertNameUsingState;
