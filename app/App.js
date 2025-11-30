// app/App.js
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { 
  NavigationContainer,
  NavigationIndependentTree
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


import {
  auth,
  onAuthStateChanged,
} from './firebaseConfig';

import LoginScreen from './tabs/LoginScreen';
import RegisterScreen from './tabs/RegisterScreen';
import WelcomeScreen from './tabs/WelcomeScreen';
import ContactScreen from './tabs/ContactScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u || null);
      if (initializing) setInitializing(false);
    });

    return unsub;
  }, [initializing]);

  if (initializing) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

 return (
  <NavigationIndependentTree>
    <NavigationContainer>
      <Stack.Navigator>
        {user ? (
          <>
            <Stack.Screen 
              name="Welcome" 
              options={{ title: 'Welcome' }}
            >
              {(props) => <WelcomeScreen {...props} user={user} />}
            </Stack.Screen>
            <Stack.Screen 
              name="Contact" 
              component={ContactScreen} 
              options={{ title: 'Contact' }}
            />
          </>
        ) : (
          <>
            <Stack.Screen 
              name="Login" 
              component={LoginScreen} 
              options={{ title: 'Login' }}
            />
            <Stack.Screen 
              name="Register" 
              component={RegisterScreen} 
              options={{ title: 'Register' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  </NavigationIndependentTree>
);

}
