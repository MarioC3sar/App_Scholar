import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';
import StudentRegistrationScreen from '../screens/StudentRegistrationScreen';
import TeacherRegistrationScreen from '../screens/TeacherRegistrationScreen';
import SubjectRegistrationScreen from '../screens/SubjectRegistrationScreen';
import GradeVisualizationScreen from '../screens/GradeVisualizationScreen';

export type RootStackParamList = {
  Login: undefined;
  Dashboard: undefined;
  StudentRegistration: undefined;
  TeacherRegistration: undefined;
  SubjectRegistration: undefined;
  GradeVisualization: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ title: 'Login', headerShown: false }}
        />
        <Stack.Screen 
          name="Dashboard" 
          component={DashboardScreen} 
          options={{ title: 'Dashboard', headerBackVisible: false }}
        />
        <Stack.Screen name="StudentRegistration" component={StudentRegistrationScreen} options={{ title: 'Register Student' }} />
        <Stack.Screen name="TeacherRegistration" component={TeacherRegistrationScreen} options={{ title: 'Register Teacher' }} />
        <Stack.Screen name="SubjectRegistration" component={SubjectRegistrationScreen} options={{ title: 'Register Subject' }} />
        <Stack.Screen name="GradeVisualization" component={GradeVisualizationScreen} options={{ title: 'Grades' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
