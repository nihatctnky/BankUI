import React, { useState } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from './src/sections/Header';
import Card from './src/sections/Card';
import Transactions from './src/sections/Transactions';

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => setIsDarkMode(prev => !prev);

  return (
    <>
     
      <View
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: isDarkMode ? '#000' : '#fff' },
        ]}
      />

      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar
          translucent
          backgroundColor="transparent"
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        />

        <View style={styles.content}>
          <Header isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
          <Card />
          <Transactions isDarkMode={isDarkMode} />
        </View>
      </SafeAreaView>
    </>
  );
};

export default App;

const styles = StyleSheet.create({
  content: {
    flex: 1,
    marginVertical: 50,
    padding:18,
  },
});
