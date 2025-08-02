import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar'; // <-- Make sure this is imported
import { Platform, View } from 'react-native';

export default function RootLayout() {
  return (
    <>
     <StatusBar style="light"  />
     <View style={{backgroundColor:Platform.OS === 'android' ? 'black' : 'transparent'}}></View>
     
    <Stack screenOptions={{
      
        headerStyle: {
          backgroundColor: '#222222', // Change this to your desired color (e.g., 'blue', '#FF5733')
        },
        headerTintColor: '#fff', // Change header text color (title and back button) to white
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        headerTitleAlign: 'center', // This centers the header title text
      }}>
      {/* This screen option ensures the "index" route (Home) doesn't show a header specific to the stack,
          if you want a custom header for it, you'd define it in index.js or a nested layout. */}
      <Stack.Screen name="index" options={{ title: 'Welcome' }} />
      <Stack.Screen name="about" options={{ title: 'About Us', headerShown: false }} />
      <Stack.Screen name="profile" options={{ title: 'User Profile' }} />
    </Stack>
    </>
  );
}