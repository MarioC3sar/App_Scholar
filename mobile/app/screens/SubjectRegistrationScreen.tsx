import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'SubjectRegistration'>;
};

const API_URL = 'http://10.0.2.2:3000';

const SubjectRegistrationScreen = ({ navigation }: Props) => {
  const [formData, setFormData] = useState({
    nome_disciplina: '',
    carga_horaria: '',
    professor_responsavel: '',
    curso: '',
    semestre: '',
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    const { nome_disciplina } = formData;
    if (!nome_disciplina) {
      Alert.alert('Validation Error', 'Please fill in the subject name.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/subjects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        Alert.alert('Success', 'Subject registered successfully!', [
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
      <Text style={styles.title}>Subject Registration</Text>
      
      <Text style={styles.label}>Nome da Disciplina*</Text>
      <TextInput style={styles.input} value={formData.nome_disciplina} onChangeText={v => handleInputChange('nome_disciplina', v)} />

      <Text style={styles.label}>Carga Horária</Text>
      <TextInput style={styles.input} value={formData.carga_horaria} onChangeText={v => handleInputChange('carga_horaria', v)} />

      <Text style={styles.label}>Professor Responsável</Text>
      <TextInput style={styles.input} value={formData.professor_responsavel} onChangeText={v => handleInputChange('professor_responsavel', v)} />

      <Text style={styles.label}>Curso</Text>
      <TextInput style={styles.input} value={formData.curso} onChangeText={v => handleInputChange('curso', v)} />

      <Text style={styles.label}>Semestre</Text>
      <TextInput style={styles.input} value={formData.semestre} onChangeText={v => handleInputChange('semestre', v)} />

      {loading ? (
        <ActivityIndicator size="large" color="#007bff" />
      ) : (
        <Button title="Register Subject" onPress={handleSubmit} />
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

export default SubjectRegistrationScreen;