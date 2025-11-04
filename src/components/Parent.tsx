import React, { useState, useEffect } from 'react';
import { View, Text, TextInput } from 'react-native';

export default function Parent() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');

  const handleChildChange = (childName: string, childAge: string) => {
    setName(childName);
    setAge(childAge);
  };

  return (
    <View style={{ padding: 20 }}>
        <Text style={{ fontWeight: 'bold' }}>Cha</Text>
        <TextInput
        placeholder="Nhập tên (cha)"
        value={name}
        onChangeText={text => setName(text)}
        style={{ borderWidth: 1, marginVertical: 5, padding: 5 }}
      />
      <TextInput
        placeholder="Nhập tuổi (cha)"
        value={age}
        onChangeText={text => setAge(text)}
        style={{ borderWidth: 1, marginVertical: 5, padding: 5 }}
        keyboardType="numeric"
      />
      <Text>
        Cha hiển thị: {name} - {age}
      </Text>

      <Child name={name} age={age} onChange={handleChildChange} />
    </View>
  );
}

interface ChildProps {
  name: string;
  age: string;
  onChange: (name: string, age: string) => void;
}

function Child({ name, age, onChange }: ChildProps) {
  const [childName, setChildName] = useState(name);
  const [childAge, setChildAge] = useState(age);

  useEffect(() => {
    setChildName(name);
    setChildAge(age);
  }, [name, age]);

  const handleNameChange = (text: string) => {
    setChildName(text);
    onChange(text, childAge);
  };

  const handleAgeChange = (text: string) => {
    setChildAge(text);
    onChange(childName, text);
  };

  return (
    <View style={{ borderWidth: 1, padding: 10, marginTop: 10 }}>
      <Text style={{ fontWeight: 'bold' }}>Con</Text>
      <TextInput
        placeholder="Nhập tên (con)"
        value={childName}
        onChangeText={handleNameChange}
        style={{ borderWidth: 1, marginVertical: 5, padding: 5 }}
      />
      <TextInput
        placeholder="Nhập tuổi (con)"
        value={childAge}
        onChangeText={handleAgeChange}
        style={{ borderWidth: 1, marginVertical: 5, padding: 5 }}
        keyboardType="numeric"
      />
      <Text>
        Con hiển thị: {childName} - {childAge}
      </Text>
    </View>
  );
}
