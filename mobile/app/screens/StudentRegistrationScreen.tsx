import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'StudentRegistration'>;
};

const API_URL = 'http://10.0.2.2:3000';

const StudentRegistrationScreen = ({ navigation }: Props) => {
  const [formData, setFormData] = useState({
    name: '',
    matricula: '',
    curso: '',
    email: '',
    telefone: '',
    cep: '',
    logradouro: '',
    numero: '',
    Bairro: '',
    cidade: '',
    estado: '',
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    const { name, matricula, curso, email } = formData;
    if (!name || !matricula || !curso || !email) {
      Alert.alert('Validation Error', 'Please fill in all required fields.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/students`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          numero: formData.numero ? parseInt(formData.numero, 10) : undefined,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        Alert.alert('Success', 'Student registered successfully!', [
          { text: 'OK', onPress: () => navigation.goBack() },
        ]);
      } else {
        Alert.alert('Registration Failed', result.error || 'An unknown error occurred.');
      }
    } catch (error) {
      Alert.alert('Network Error', 'Could not connect to the server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Student Registration</Text>
      
      <Text style={styles.label}>Name*</Text>
      <TextInput style={styles.input} value={formData.name} onChangeText={v => handleInputChange('name', v)} />

      <Text style={styles.label}>Matricula*</Text>
      <TextInput style={styles.input} value={formData.matricula} onChangeText={v => handleInputChange('matricula', v)} />

      <Text style={styles.label}>Curso*</Text>
      <TextInput style={styles.input} value={formData.curso} onChangeText={v => handleInputChange('curso', v)} />

      <Text style={styles.label}>Email*</Text>
      <TextInput style={styles.input} value={formData.email} onChangeText={v => handleInputChange('email', v)} keyboardType="email-address" />

      <Text style={styles.label}>Telefone</Text>
      <TextInput style={styles.input} value={formData.telefone} onChangeText={v => handleInputChange('telefone', v)} keyboardType="phone-pad" />

      <Text style={styles.label}>CEP</Text>
      <TextInput style={styles.input} value={formData.cep} onChangeText={v => handleInputChange('cep', v)} keyboardType="numeric" />

      <Text style={styles.label}>Logradouro</Text>
      <TextInput style={styles.input} value={formData.logradouro} onChangeText={v => handleInputChange('logradouro', v)} />

      <Text style={styles.label}>Número</Text>
      <TextInput style={styles.input} value={formData.numero} onChangeText={v => handleInputChange('numero', v)} keyboardType="numeric" />

      <Text style={styles.label}>Bairro</Text>
      <TextInput style={styles.input} value={formData.Bairro} onChangeText={v => handleInputChange('Bairro', v)} />

      <Text style={styles.label}>Cidade</Text>
      <TextInput style={styles.input} value={formData.cidade} onChangeText={v => handleInputChange('cidade', v)} />

      <Text style={styles.label}>Estado</Text>
      <TextInput style={styles.input} value={formData.estado} onChangeText={v => handleInputChange('estado', v)} />

      {loading ? (
        <ActivityIndicator size="large" color="#007bff" />
      ) : (
        <Button title="Register Student" onPress={handleSubmit} />
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  label: { fontSize: 16, marginBottom: 5, color: '#555' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 15, fontSize: 16 },
});

export default StudentRegistrationScreen;