// /**
//  * Sample React Native App
//  * https://github.com/facebook/react-native
//  *
//  * @format
//  */

// import { NewAppScreen } from '@react-native/new-app-screen';
// import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
// import {
//   SafeAreaProvider,
//   useSafeAreaInsets,
// } from 'react-native-safe-area-context';

// function App() {
//   const isDarkMode = useColorScheme() === 'dark';

//   return (
//     <SafeAreaProvider>
//       <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
//       <AppContent />
//     </SafeAreaProvider>
//   );
// }

// function AppContent() {
//   const safeAreaInsets = useSafeAreaInsets();

//   return (
//     <View style={styles.container}>
//       <NewAppScreen
//         templateFileName="App.tsx"
//         safeAreaInsets={safeAreaInsets}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });

// export default App;

import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from './src/components/DisplayStudentInfo';
import DisplayStudentInfo from './src/components/DisplayStudentInfo';
import AlertNameUsingState from './src/components/AlertNameUsingState';
import LinearEquationSolver from './src/components/LinearEquationSolver';
import Parent from './src/components/Parent';
import GiaiPTBac1 from './src/components/GiaiPTBac1';
import Calculator from './src/components/Calculator';
import BMICalculator from './src/components/BMICalculator';
import BMI from './src/components/BMI';
import GridLayout from './src/components/GridLayout';
import Products from './src/components/Products';
import DisplayProducts from './src/components/StudentManagement';
import StudentManagement from './src/components/StudentManagement';
import Contacts from './src/components/Contacts';

function App() {
    const isDarkMode = useColorScheme() === 'dark';

    return (
        <SafeAreaProvider>
            <StatusBar
                barStyle={isDarkMode ? 'light-content' : 'dark-content'}
            />
            <Contacts />
        </SafeAreaProvider>
    );
}

export default App;
