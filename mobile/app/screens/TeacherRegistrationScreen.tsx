import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'TeacherRegistration'>;
};

const API_URL = 'http://10.0.2.2:3000';

const TeacherRegistrationScreen = ({ navigation }: Props) => {
  const [formData, setFormData] = useState({
    name: '',
    titulacao: '',
    area_atuacao: '',
    tempo_docencia: '',
    email: '',
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    const { name, email } = formData;
    if (!name || !email) {
      Alert.alert('Validation Error', 'Please fill in name and email.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/teachers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        Alert.alert('Success', 'Teacher registered successfully!', [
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
      <Text style={styles.title}>Teacher Registration</Text>
      
      <Text style={styles.label}>Name*</Text>
      <TextInput style={styles.input} value={formData.name} onChangeText={v => handleInputChange('name', v)} />

      <Text style={styles.label}>Email*</Text>
      <TextInput style={styles.input} value={formData.email} onChangeText={v => handleInputChange('email', v)} keyboardType="email-address" />

      <Text style={styles.label}>Titulação</Text>
      <TextInput style={styles.input} value={formData.titulacao} onChangeText={v => handleInputChange('titulacao', v)} />

      <Text style={styles.label}>Área de Atuação</Text>
      <TextInput style={styles.input} value={formData.area_atuacao} onChangeText={v => handleInputChange('area_atuacao', v)} />

      <Text style={styles.label}>Tempo de Docência</Text>
      <TextInput style={styles.input} value={formData.tempo_docencia} onChangeText={v => handleInputChange('tempo_docencia', v)} />

      {loading ? (
        <ActivityIndicator size="large" color="#007bff" />
      ) : (
        <Button title="Register Teacher" onPress={handleSubmit} />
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

export default TeacherRegistrationScreen;