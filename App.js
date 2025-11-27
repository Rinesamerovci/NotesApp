import * as React from 'react';
import { useState, createContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TouchableOpacity, Text, StyleSheet, Appearance, View } from 'react-native';
import HomeScreen from './screens/Home';
import CreateEditNoteScreen from './screens/CreateEditNote';

// 🎨 Theme Context
export const ThemeContext = createContext();

const Stack = createNativeStackNavigator();

// Define Color Palettes
const lightTheme = {
  primary: '#93C572', // Pistachio Green
  secondary: '#6B8E23', // Darker Pistachio (for buttons)
  background: '#F5F5F5', // Light background
  card: '#FFFFFF',      // Card/List item background
  text: '#333333',      // Dark text
  placeholder: '#888888',
  inputBackground: '#FFFFFF',
};

const darkTheme = {
  primary: '#556B2F', // Dark Olive Green (Darker Pistachio)
  secondary: '#93C572', // Pistachio Green (for buttons)
  background: '#121212', // Very dark background
  card: '#1E1E1E',      // Dark card background
  text: '#EEEEEE',      // Light text
  placeholder: '#A0A0A0',
  inputBackground: '#2C2C2C',
};

function App() {
  const colorScheme = Appearance.getColorScheme();
  const [theme, setTheme] = useState(colorScheme === 'dark' ? darkTheme : lightTheme);
  const [mode, setMode] = useState(colorScheme === 'dark' ? 'dark' : 'light');

  const toggleTheme = () => {
    const newMode = mode === 'light' ? 'dark' : 'light';
    setMode(newMode);
    setTheme(newMode === 'dark' ? darkTheme : lightTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, mode, toggleTheme }}>
      <NavigationContainer>
        <Stack.Navigator 
          initialRouteName="Home"
          screenOptions={{
            headerStyle: { backgroundColor: theme.primary },
            headerTintColor: theme.text,
            headerTitleStyle: { fontWeight: 'bold', color: theme.text },
          }}
        >
          <Stack.Screen 
            name="Home" 
            component={HomeScreen} 
            options={({ navigation }) => ({ 
              title: 'Notes App',
              headerStyle: { backgroundColor: theme.primary },
              headerTitleStyle: { color: theme.text },
              headerRight: () => (
                <View style={{ flexDirection: 'row' }}>
                  {/* Theme Toggle Button */}
                  <TouchableOpacity 
                    style={[styles.headerButton, { backgroundColor: theme.secondary, marginRight: 10 }]} 
                    onPress={toggleTheme}
                  >
                    <Text style={styles.headerButtonText}>
                      {mode === 'light' ? '🌙' : '☀️'}
                    </Text>
                  </TouchableOpacity>
                  {/* Create Note Button (FIXED PLACEMENT IN HEADER) */}
                  <TouchableOpacity 
                    style={[styles.headerButton, { backgroundColor: theme.secondary }]} 
                    onPress={() => navigation.navigate('CreateEditNote', { isEdit: false })}
                  >
                    <Text style={styles.headerButtonText}>+</Text>
                  </TouchableOpacity>
                </View>
              ),
            })}
          />
          <Stack.Screen 
            name="CreateEditNote" 
            component={CreateEditNoteScreen} 
            options={({ route }) => ({ 
              title: route.params?.isEdit ? 'Edit Note' : 'Create New Note',
              headerStyle: { backgroundColor: theme.primary },
              headerTitleStyle: { color: theme.text },
            })} 
          />
        </Stack.Navigator>
      </NavigationContainer>
    </ThemeContext.Provider>
  );
}

const styles = StyleSheet.create({
  headerButton: {
    padding: 5,
    borderRadius: 15,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerButtonText: {
    color: '#FFFFFF', // White text for both buttons
    fontSize: 18,
    lineHeight: 18,
    fontWeight: 'bold',
  }
});

export default App;