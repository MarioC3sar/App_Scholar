import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert } from 'react-native';

const API_URL = 'http://10.0.2.2:3000'; // Use 10.0.2.2 for Android emulator, localhost for iOS simulator/web

interface Grade {
  id: string;
  disciplina: string;
  nota1?: number;
  nota2?: number;
  media?: number;
  situacao?: string;
}

const GradeVisualizationScreen = () => {
  const [grades, setGrades] = useState<Grade[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGrades = async () => {
      try {
        const response = await fetch(`${API_URL}/grades`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: Grade[] = await response.json();
        setGrades(data);
      } catch (e: any) {
        setError(e.message || 'Failed to fetch grades');
        Alert.alert('Error', e.message || 'Failed to fetch grades');
      } finally {
        setLoading(false);
      }
    };

    fetchGrades();
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Loading grades...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Error: {error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Grade Visualization</Text>
      {grades.length === 0 ? (
        <Text style={styles.noGradesText}>No grades to display.</Text>
      ) : (
        <FlatList
          data={grades}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.gradeItem}>
              <Text style={styles.discipline}>{item.disciplina}</Text>
              <Text>Nota 1: {item.nota1 ?? 'N/A'}</Text>
              <Text>Nota 2: {item.nota2 ?? 'N/A'}</Text>
              <Text style={styles.media}>Média: {item.media ?? 'N/A'}</Text>
              <Text style={item.situacao === 'Approved' ? styles.approved : styles.failed}>Situação: {item.situacao ?? 'N/A'}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 25,
    textAlign: 'center',
    color: '#333',
  },
  gradeItem: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderLeftWidth: 5,
    borderLeftColor: '#007bff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  discipline: {
    fontSize: 20,
    fontWeight: '600',
    color: '#007bff',
    marginBottom: 8,
  },
  media: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 5,
    color: '#333',
  },
  approved: {
    color: 'green',
    fontWeight: 'bold',
  },
  failed: {
    color: 'red',
    fontWeight: 'bold',
  },
  noGradesText: {
    textAlign: 'center',
    fontSize: 18,
    color: '#6c757d',
    marginTop: 50,
  },
  errorText: {
    color: 'red',
    fontSize: 18,
    textAlign: 'center',
  },
});

export default GradeVisualizationScreen;