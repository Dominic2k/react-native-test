import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Button, Alert } from 'react-native';

const UserInfo = ({ name, age }: { name: string; age: string }) => {
  const handlePress = () => {
    if (name && age) {
      Alert.alert("Thông tin của bạn", `Tên: ${name}\nTuổi: ${age}`);
    } else {
      Alert.alert("Thông báo", "Chưa có thông tin");
    }
  };

  return (
    <View style={styles.childContainer}>
      <Button title="Hiển thị thông tin" onPress={handlePress} />
    </View>
  );
};

const DisplayStudentInfo = () => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');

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

      <UserInfo name={name} age={age} />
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
  childContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
});

export default DisplayStudentInfo;
