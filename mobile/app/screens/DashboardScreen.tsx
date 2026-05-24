import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type DashboardScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Dashboard'>;
};

const DashboardScreen = ({ navigation }: DashboardScreenProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Main Dashboard</Text>
      
      <TouchableOpacity 
        style={styles.card} 
        onPress={() => navigation.navigate('StudentRegistration')}
      >
        <Text style={styles.cardTitle}>Register Student</Text>
        <Text style={styles.cardDescription}>Add a new student to the system</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.card} 
        onPress={() => navigation.navigate('TeacherRegistration')}
      >
        <Text style={styles.cardTitle}>Register Teacher</Text>
        <Text style={styles.cardDescription}>Add a new teacher to the system</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.card} 
        onPress={() => navigation.navigate('SubjectRegistration')}
      >
        <Text style={styles.cardTitle}>Register Subject</Text>
        <Text style={styles.cardDescription}>Add a new subject to the system</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.card} 
        onPress={() => navigation.navigate('GradeVisualization')}
      >
        <Text style={styles.cardTitle}>Grade Visualization</Text>
        <Text style={styles.cardDescription}>View grades and report cards</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  card: {
    backgroundColor: '#f8f9fa',
    padding: 20,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#e9ecef',
    elevation: 2, // shadow for android
    shadowColor: '#000', // shadow for iOS
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#007bff',
    marginBottom: 5,
  },
  cardDescription: {
    fontSize: 14,
    color: '#6c757d',
  },
});

export default DashboardScreen;
