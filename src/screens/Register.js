import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { register } from '../api/auth';

export default function Register({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 24 }}>Register</Text>
      <TextInput placeholder='Email' onChangeText={setEmail} />
      <TextInput placeholder='Password' secureTextEntry onChangeText={setPassword} />
      <Button title='Register' onPress={async () => {
        await register(email, password, 'worker');
        navigation.navigate('Login');
      }} />
    </View>
  );
}
