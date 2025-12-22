import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { login } from '../api/auth';

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 24 }}>Login</Text>
      <TextInput placeholder='Email' onChangeText={setEmail} />
      <TextInput placeholder='Password' secureTextEntry onChangeText={setPassword} />
      <Button title='Login' onPress={async () => {
        await login(email, password);
        navigation.navigate('Dashboard');
      }} />
      <Button title='Register' onPress={() => navigation.navigate('Register')} />
    </View>
  );
}
