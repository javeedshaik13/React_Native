import { Stack } from 'expo-router';
import {StyleSheet,Text,useColorScheme,View} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { StackScreen } from 'react-native-screens';
import {Colors} from '../constants/Colors';
export default function Layout() {
const colorScheme = useColorScheme(); // This can be dynamic based on user preference
const theme=Colors[colorScheme] ??Colors.light;
  return (
    <>
    <StatusBar value='auto'/>
    <Stack screenOptions={{headerStyle:{backgroundColor:theme.navBackground},headerTintColor:'#fff',headerTitleStyle:{fontWeight:'bold'}}}>
      <Stack.Screen name='index' options={{title:'Home'}}/>
      <Stack.Screen name='about' options={{title:'About'}}/>
      <Stack.Screen name='contact' options={{title:'Contact',headerShown:false}}/>
    </Stack>  
    </>);
}
 

const styles =StyleSheet.create({
  footer: {fontSize:16, textAlign:'center', padding:10, backgroundColor:'#f8f8f8'}  
})